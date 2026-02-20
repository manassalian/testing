Context
  
 Adding a Division level to the Investigation drill-down hierarchy, sitting between "Overall Portfolio" and "Business Unit". 
  Currently the navigation is:

 /investigation → BU Cards → Stage1_BU → Stage2_Product → Stage4_Item

 After this change:

 /investigation → Division Cards → Stage0_Division (division dashboard) → Stage1_BU → Stage2_Product → Stage4_Item

 User wants:
 1. Division cards replace BU cards at /investigation
 2. Clicking a division opens Stage0_Division: same layout/tabs as Stage1_BU, but at division level
   - KPIs: Total Revenue, Avg Revenue, Total BUs, Total Products, Total Customers
   - Revenue tab: Top BU table + BU by Revenue bar chart + Geography + Monthly Revenue
   - Churn tab: same charts as Stage1_BU but division-filtered
   - Support tab: same charts as Stage1_BU but division-filtered
 3. Clicking a BU from Stage0_Division opens Stage1_BU for that BU (existing flow)

 Backend is already updated. Key API calls:
 - POST /subscription_revenue/metrics?level=division → division cards & KPIs
 - POST /subscription_revenue/metrics?level=bu with { division_name: [...] } → BUs within division
 - SubscriptionRevenueFilter already has division_name?: string[] field

 ---
 Phase 1: Division Cards + Routing (Foundation)

 New files:
 1. src/store/selectedDivisionStore.ts — Zustand store for selected division (mirrors selectedBuStore.ts)
 2. src/hooks/hierarchy/useDivisions.ts — Fetches POST /subscription_revenue/metrics?level=division, transforms to
 DivisionCard[] (mirrors useBusinessUnits.ts)
 3. src/components/common/widgets/DivisionCards/DivisionCards.tsx — Cards grid (mirrors BusinessUnitCards.tsx); shows        
 division_name, total_revenue, total_bu, total_customer; click fires onDivisionSelect(divisionName)
 4. src/components/features/DrillDown/DivisionCardsView.tsx — Wrapper view (mirrors BUCardsView.tsx); heading "Choose a      
 division to explore"; renders <DivisionCards onDivisionSelect={...} />

 Modified files:

 App.tsx changes:

 - Route changes: /investigation/:divisionSlug?/:buSlug?/:productSlug?/:itemSlug?
 - Add divisionSlug to params destructure
 - Add division resolution: useDivisions() hook → find division where slugify(div.division_name) === divisionSlug →
 resolvedDivisionName
 - Update ScopeState to add divisionId: string | null (use division_name as ID since no div_id in metrics API)
 - Update scope memo to include divisionId: resolvedDivisionName
 - Update updateScope for divisionId key: sets divisionSlug in URL, clears buSlug/productSlug/itemSlug
 - Update goBack: if itemId → clear item; elif productId → clear product; elif buId → clear BU (go to division dashboard);   
 elif divisionId → clear division (go back to division cards)
 - Update breadcrumbs: add division crumb between header and BU crumb
 - Update sidebar: add Division selector before BU selector
 - Update selectedBuStore sync: only sync when scope.buId exists
 - Add division store sync: setSelectedDivision(scope.divisionId) via selectedDivisionStore

 InvestigationView.tsx changes:

 - Update currentStageId logic:
   - -1 when !divisionId && !buId → Division cards (new)
   - 0 when divisionId && !buId → Stage0_Division (new)
   - 1 when divisionId && buId && !productId → Stage1_BU (unchanged)
   - 2, 4 unchanged
 - Add case -1: render <DivisionCardsView onDivisionSelect={(name) => actions.updateScope('divisionId', name)} />
 - Add case 0: render <Stage0Division divisionName={scope.divisionId} onBUSelect={(id) => actions.updateScope('buId', id)}   
 />
 - Import Stage0Division lazily

 ---
 Phase 2: Stage0_Division Dashboard

 New files:

 5. src/hooks/revenue/useDivisionRevenueMetrics.ts — Calls POST /subscription_revenue/metrics?level=division with {
 division_name: [divisionName], date_key: [...] }. Returns { totalRevenue, totalCustomers, totalBUs, totalProducts,
 averageRevenue, isLoading }. Mirrors useBURevenueMetrics.ts.
 6. src/hooks/useBUsInDivision.ts — Calls POST /subscription_revenue/metrics?level=bu with { division_name: [divisionName],  
 date_key: [...] }. Returns BUInDivision[] with { buId, buName, totalRevenue, totalCustomer, totalProduct, averageRevenue }. 
  Used for Top BU table and chart.
 7. src/hooks/kpi/useDivisionKPIs.tsx — Mirrors useBUKPIs.tsx. Returns KPICardProps[]:
   - Total Revenue (from useDivisionRevenueMetrics)
   - Average Revenue
   - Total Customers
   - Total BUs (total_bu from API)
   - Total Products (total_product from API)
   - Support Tickets (placeholder/TODO initially, integrate support later)
 8. src/components/common/charts/BUsList/BUsList.tsx — Top BU table component. Mirrors ProductsList.tsx. Accepts {
 divisionName, onBUSelect }. Uses useBUsInDivision. Renders sortable table with columns: BU Name, Revenue, Customers,        
 Products. Clicking a row calls onBUSelect(bu.buId).
 9. src/components/common/charts/BUsByRevenue/BUsByRevenue.tsx — Horizontal bar chart for top 10 BUs by revenue. Mirrors     
 ProductsByRevenue.tsx. Accepts { divisionName, height, onBUSelect }. Uses useBUsInDivision. Uses Recharts BarChart
 (horizontal).
 10. src/components/features/Stage0_Division/Stage0_Division.tsx — Main division dashboard. Same structure as Stage1_BU.tsx: 
 interface Stage0DivisionProps {
   divisionName: string | null;
   onBUSelect: (buId: string) => void;
 }
   - DateRangeFilter
   - KPIGrid (from useDivisionKPIs)
   - TabNavigation: ['Revenue Metrics', 'Churn Risk Analysis', 'Support Cases']
   - Smart prefetch (same pattern as Stage1_BU)
   - Revenue tab: <BUsList> + <BUsByRevenue> + <RegionDistribution divisionName={...}> + <RevenueTrend divisionName={...}>   
   - Churn tab: <ProductsByChurnRisk divisionName={...}> + <ChurnDistribution divisionName={...}> + <MonthlyChurnRate        
 divisionName={...}>
   - Support tab: standard support charts with divisionName filter

 For charts not yet updated to support divisionName, use <ChartLoader /> placeholder with TODO comment. Integrate
 progressively.

 ---
 Phase 3: Chart Integration (progressive, per chart)

 Existing charts that need divisionName prop added (optional, extend existing buId pattern):
 - RevenueTrend — add divisionName?: string prop, pass to revenue hook as division_name filter
 - RegionDistribution — same approach
 - ProductsByChurnRisk → at division level, shows top products across division
 - ChurnDistribution — add divisionName filter
 - MonthlyChurnRate — add divisionName filter
 - MonthlyTicketsRaised, ChannelUsage, CaseStatusDonut, OpenedVsResolvedTimeline — add divisionName filter

 Each chart hook (e.g., useBURevenueTimeline) gets divisionName?: string param → passed as division_name: [divisionName] to  
 SubscriptionRevenueFilter. Since filter already supports division_name, this is a small change per hook.

 ---
 Critical Files to Modify

 ┌─────────────────────────────────────────────────────────────┬──────────────────────────────────────────┐
 │                            File                             │                  Change                  │
 ├─────────────────────────────────────────────────────────────┼──────────────────────────────────────────┤
 │ src/App.tsx                                                 │ Route + scope + navigation + breadcrumbs │
 ├─────────────────────────────────────────────────────────────┼──────────────────────────────────────────┤
 │ src/components/features/Investigation/InvestigationView.tsx │ Add stages -1 and 0                      │
 └─────────────────────────────────────────────────────────────┴──────────────────────────────────────────┘

 Critical Files to Create

 ┌───────────────────────────────────────────────────────────────┬──────────────────────────┐
 │                             File                              │         Purpose          │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/store/selectedDivisionStore.ts                            │ Division state           │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/hooks/hierarchy/useDivisions.ts                           │ Division cards data      │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/hooks/revenue/useDivisionRevenueMetrics.ts                │ Division KPI data        │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/hooks/useBUsInDivision.ts                                 │ BU list within division  │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/hooks/kpi/useDivisionKPIs.tsx                             │ KPI cards for division   │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/components/common/widgets/DivisionCards/DivisionCards.tsx │ Division selection cards │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/components/features/DrillDown/DivisionCardsView.tsx       │ Division cards wrapper   │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/components/common/charts/BUsList/BUsList.tsx              │ Top BU table             │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/components/common/charts/BUsByRevenue/BUsByRevenue.tsx    │ BU revenue bar chart     │
 ├───────────────────────────────────────────────────────────────┼──────────────────────────┤
 │ src/components/features/Stage0_Division/Stage0_Division.tsx   │ Division dashboard       │
 └───────────────────────────────────────────────────────────────┴──────────────────────────┘

 Reused Patterns

 - useBusinessUnits.ts → template for useDivisions.ts
 - BusinessUnitCards.tsx → template for DivisionCards.tsx
 - BUCardsView.tsx → template for DivisionCardsView.tsx
 - useBURevenueMetrics.ts → template for useDivisionRevenueMetrics.ts
 - useBUKPIs.tsx → template for useDivisionKPIs.tsx
 - ProductsList.tsx → template for BUsList.tsx
 - ProductsByRevenue.tsx → template for BUsByRevenue.tsx
 - Stage1_BU.tsx → template for Stage0_Division.tsx

 ---
 Verification

 1. /investigation shows division cards (Construction..., Healthcare...)
 2. Click a division → URL /investigation/construction-property-infrastructure, shows Stage0_Division with KPIs and BU list  
 3. KPIs load from POST /subscription_revenue/metrics?level=division with division filter
 4. BU table/chart loads from POST /subscription_revenue/metrics?level=bu with division_name filter
 5. Click a BU from the table → URL /investigation/construction-property-infrastructure/eg-construction, shows Stage1_BU     
 6. Back button from Stage1_BU → returns to Stage0_Division for that division
 7. Back button from Stage0_Division → returns to Division cards
 8. Breadcrumbs show: Division → BU → Product → Item
 9. Sidebar shows Division selector + BU selector