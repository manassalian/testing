# Product Requirements Document (PRD)

## Customer Health & Revenue Analytics Dashboard

**Version:** 1.0
**Last Updated:** 2026-02-12
**Status:** Active Development

---

## 1. Product Name

**Customer Health & Revenue Analytics Dashboard**

---

## 2. Objective

Build a multi-level analytics dashboard that provides comprehensive insights into:

- **Revenue** - Track and analyze revenue across all levels
- **Support Tickets** - Monitor ticket volume, resolution, and trends
- **Churn Risk** - Identify and track customer churn patterns
- **Customer Geography** - Visualize customer distribution and regional performance
- **Product Performance** - Analyze product health and revenue contribution

The system must support **role/BU-based access control** and allow drill-down navigation across:

```
Overall → Business Unit → Product → Sub Product → Product Item
```

---

## 3. User Roles & Access

### Authentication (Keycloak)

- **Login** - User authentication via Keycloak
- **Logout** - Secure session termination
- **Session Persistence** - Maintain user session across page refreshes
- **Token-Based Auth** - JWT tokens for secure API communication
- **BU Mapping** - User's assigned Business Units returned during login

### Access Control

- Users see only their assigned Business Units
- Role-based navigation restrictions
- BU-level data isolation

---

## 4. Filters

### Overall Level Filters

- **Date Range** - Select start and end dates for analysis

### BU / Product / SubProduct / Item Level Filters

- **Date Range** - Time period selection
- **Geography** - Filter by region/country
- **Channel** - Filter by sales/support channel
- **Case Type** - Filter by ticket category
- **Ticket Status** - Filter by open/closed/pending status

---

## 5. Dashboard Structure

### 5.1 OVERALL DASHBOARD

**Level:** Portfolio-wide view

#### Scorecards

| Metric | Description |
|--------|-------------|
| Total Revenue | Sum of all revenue across portfolio |
| Average Revenue | Mean revenue per customer/account |
| Ticket Resolution % | Percentage of resolved vs. total tickets |
| Overall Churn Rate | Portfolio-wide churn percentage |
| Total Support Tickets | Count of all support tickets |

#### Graphs

1. **Monthly Revenue** - Area or Line chart showing revenue trends
2. **Open vs Closed Tickets** - Bar chart comparing ticket statuses
3. **Overall Churn Distribution** - Pie chart showing churn breakdown
4. **Geographic Customer & Revenue Count** - Map visualization
5. **Monthly Churn Rate** - Line chart showing churn trends over time
6. **Monthly Tickets Raised** - Bar chart of ticket volume by month

---

### 5.2 BUSINESS UNIT DASHBOARD

**Level:** Individual BU analysis
**Navigation:** Click on BU from Overall Dashboard

#### Scorecards

| Metric | Description |
|--------|-------------|
| Total Revenue | BU total revenue |
| Average Revenue | Mean revenue for this BU |
| Ticket Resolution % | BU-specific resolution rate |
| Churn Rate | BU churn percentage |
| Total Support Tickets | BU ticket count |

#### Graphs

1. **Top Products** - Interactive list with drill-down capability
2. **Top Products by Revenue** - Bar chart showing product revenue ranking
3. **Top Products by Churn Risk** - Risk-ranked product list
4. **Monthly Revenue** - Area/Line chart for BU revenue trends
5. **Open vs Closed Tickets** - Ticket status comparison
6. **Churn Distribution** - Pie chart of churn categories
7. **Geographic Count** - Map showing customers + revenue by region
8. **Monthly Churn Rate Timeline** - Time series churn analysis
9. **Monthly Tickets Raised** - Ticket volume trends
10. **Channel Usage** - Distribution of customer channels

---

### 5.3 PRODUCT DASHBOARD

**Level:** Product-level deep dive
**Navigation:** Click on Product from BU Dashboard

#### Scorecards

| Metric | Description |
|--------|-------------|
| Total Revenue | Product total revenue |
| Average Revenue | Mean revenue for this product |
| Ticket Resolution % | Product-specific resolution rate |
| Churn Rate | Product churn percentage |
| Total Support Tickets | Product ticket count |

#### Graphs

1. **SubProducts List** - Interactive list with drill-down
2. **SubProducts by Churn Risk** - Risk-ranked subproduct view
3. **Monthly Revenue** - Revenue trends for this product
4. **Open vs Closed Tickets** - Ticket status breakdown
5. **Geographic Revenue + Churn** - Regional performance with churn overlay
6. **Monthly Churn Timeline** - Churn trends over time
7. **Channel Usage** - Channel distribution for this product

---

### 5.4 SUB-PRODUCT DASHBOARD

**Level:** Sub-product analysis
**Navigation:** Click on SubProduct from Product Dashboard

#### Scorecards

| Metric | Description |
|--------|-------------|
| Total Revenue | SubProduct total revenue |
| Average Revenue | Mean revenue for this subproduct |
| Ticket Resolution % | SubProduct-specific resolution rate |
| Churn Rate | SubProduct churn percentage |
| Total Support Tickets | SubProduct ticket count |

#### Graphs

1. **Product Items List** - Interactive list with drill-down
2. **Product Items by Churn Risk** - Risk-ranked item view
3. **Monthly Revenue** - Revenue trends for this subproduct
4. **Open vs Closed Tickets** - Ticket status breakdown
5. **Geographic Revenue + Churn** - Regional performance analysis
6. **Monthly Churn Timeline** - Churn trends over time
7. **Channel Usage** - Channel distribution for this subproduct

---

### 5.5 PRODUCT ITEM DASHBOARD

**Level:** Item-level granular view
**Navigation:** Click on Item from SubProduct Dashboard

#### Scorecards

| Metric | Description |
|--------|-------------|
| Total Revenue | Item total revenue |
| Average Revenue | Mean revenue per customer for this item |
| Ticket Resolution % | Item-specific resolution rate |
| Churn Rate | Item churn percentage |
| Total Support Tickets | Item ticket count |
| Total Customers | Number of customers using this item |

#### Graphs

1. **Top Risk Customers** - List of customers with highest churn risk
2. **Support Ticket Status** - Breakdown of ticket statuses
3. **Channel Distribution** - Channel usage for this item
4. **Case Type Distribution** - Types of support cases

#### Tabular Data

- **Customer List Grid** - Detailed table of all customers for this item
  - Customer Name
  - Revenue
  - Churn Risk Score
  - Open Tickets
  - Last Activity Date
  - Geography

---

## 6. Frontend Requirements

### Technology Stack

- **Framework:** Vite + React 19 and TypeScript
- **Styling:** Tailwind CSS v4
- **Build Tool:** Vite
- **Charts:** Recharts + react-simple-maps

### ⚠️ IMPORTANT: Dashboard Cleanup & Finalization

#### Remove Extra Graphs and KPIs
- **Remove all existing graphs and KPIs** that are not listed in sections 5.1 to 5.5
- Only implement the **exact graphs and scorecards** specified in this PRD
- Do NOT add additional visualizations or metrics beyond what's documented
- If extra components exist in the codebase, remove them completely

#### Static Display - No Expandable Components
- **Remove on-click expansion** of KPIs and graphs
- All KPIs should be **static cards** - no click interactions
- All graphs should be **always visible** - no expand/collapse functionality
- Keep the UI clean and straightforward without unnecessary interactions

### UI/UX Requirements

- **Role-Based Navigation** - Show only accessible BUs/levels
- **Drill-Down Breadcrumbs** - Clear navigation path display
- **Dynamic Filters** - Real-time filter application
- **Skeleton Loaders** - Show loading states for all components
- **Error States** - Graceful error handling with user feedback
- **Empty States** - Clear messaging when no data exists
- **Dummy Data Fallback** - Mock data when API not ready
- **Fully Responsive Design** - Seamless experience on desktop, tablet, and mobile
  - Mobile-first approach
  - Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
  - Touch-friendly interactions on mobile
  - Collapsible sidebar on mobile
  - Optimized chart rendering for small screens
- **"Data Pending Integration" Badge** - Visual indicator when using mock data

### Code Quality & Architecture Standards

**See `FRONTEND_CODING_STANDARDS.md` for comprehensive guidelines**

#### Component Architecture
- **Modular Design** - Small, single-responsibility components
- **Component Segregation**:
  ```
  /components
    /common
      /widgets   - Reusable UI components (KPICard, Selector, etc.)
      /charts    - Chart wrapper components
      /layout    - Layout components (Sidebar, Header, Breadcrumbs)
    /features    - Feature-specific components (OverallPortfolio, Stage views)
    /storage     - Data storage and enrichment utilities
  ```
- **Composition Over Inheritance** - Prefer composition patterns
- **Atomic Design** - Follow atoms → molecules → organisms → pages

#### Hooks Organization
- **Custom Hooks Segregation**:
  ```
  /hooks
    /useAuth.ts          - Authentication logic
    /useFilters.ts       - Filter state management
    /useDashboardData.ts - Data fetching logic
    /useBreakpoint.ts    - Responsive utilities
  ```
- **Business Logic in Hooks** - Keep components presentational
- **Reusable Hooks** - DRY principle for common patterns

#### Type Safety
- **Strict TypeScript** - No `any` types
- **Type Segregation**:
  ```
  /types
    /api.types.ts        - API response types
    /dashboard.types.ts  - Dashboard-specific types
    /auth.types.ts       - Authentication types
    /common.types.ts     - Shared utility types
  ```
- **Interface Over Type** - Prefer interfaces for object shapes
- **Discriminated Unions** - For state variants

#### State Management
- **Local State** - useState for component-level state
- **Context API** - For shared state (auth, filters, theme)
- **Server State** - React Query/SWR for API data
- **No Global Store Unless Necessary** - Avoid Redux if not needed

#### Performance Optimization
- **Code Splitting** - Dynamic imports for routes
- **Lazy Loading** - Defer loading of heavy components
- **Memoization** - useMemo/useCallback where appropriate
- **Virtualization** - For long lists (react-window/react-virtual)

#### Best Practices
- **React Best Practices** - Use functional components with hooks
- **Client-Side Rendering** - Vite provides fast HMR and build times
- **Code Splitting** - Use React.lazy() and Suspense for lazy loading
- **Error Boundaries** - Wrap components with error boundaries
- **Loading States** - Proper Suspense fallbacks for lazy-loaded components
- **Accessibility** - WCAG 2.1 AA compliance
- **Testing** - Unit tests for utilities, integration tests for features

---

## 7. Backend Integration Rules

### API Integration Strategy

#### If API Exists and Is Ready
✅ Integrate live API
✅ Use real-time data
✅ Implement error handling

#### If API Not Ready
⚠️ Render component with dummy JSON data
⚠️ Show **"Data Pending Integration"** badge
⚠️ Log console warning: `"Using mock data for [component name]"`
⚠️ Update `api_checklist.json` with status

---

## 8. API Checklist Management

### File: `api_checklist.json`

Claude must maintain this file to track API integration status.

#### Structure

```json
[
  {
    "name": "getOverallRevenue",
    "level": "overall",
    "endpoint": "/api/v1/overall/revenue",
    "status": "ready",
    "integrated": true,
    "lastUpdated": "2026-02-12"
  },
  {
    "name": "getBUMonthlyChurn",
    "level": "bu",
    "endpoint": "/api/v1/bu/{id}/churn/monthly",
    "status": "not_ready",
    "integrated": false,
    "lastUpdated": "2026-02-12"
  },
  {
    "name": "getProductTopRiskCustomers",
    "level": "item",
    "endpoint": "/api/v1/item/{id}/customers/risk",
    "status": "pending",
    "integrated": false,
    "lastUpdated": "2026-02-12"
  }
]
```

#### Status Values

- `"ready"` - API endpoint exists and tested
- `"not_ready"` - API endpoint not yet developed
- `"pending"` - API development in progress
- `"deprecated"` - API no longer used

---

## 9. Dummy Data Rules

### Location

Place all mock data under:
```
/frontend/src/mocks/data/
```

### Structure Requirements

- **Identical to Backend Response** - Mock data must match API schema exactly
- **Complete Data Sets** - Include all required fields
- **Realistic Values** - Use production-like data for testing
- **Toggle Flag** - Control via environment variable

### Environment Variable

```bash
VITE_USE_MOCK_DATA=true   # Use mock data
VITE_USE_MOCK_DATA=false  # Use real API
```

### File Organization

```
/frontend/src/mocks/data/
├── overall/
│   ├── revenue.json
│   ├── tickets.json
│   └── churn.json
├── bu/
│   ├── products.json
│   ├── revenue.json
│   └── geography.json
├── product/
├── subproduct/
└── item/
```

---

## 10. Feature Tracking (prd.json)

### File: `prd.json`

Claude must maintain this file to track feature implementation status.

#### Structure

```json
{
  "features": [
    {
      "id": "AUTH-001",
      "category": "authentication",
      "description": "User can log in via Keycloak",
      "priority": "high",
      "steps": [
        "Navigate to login page",
        "Enter valid credentials",
        "Verify JWT token received",
        "Verify BU mapping returned",
        "Check redirect to dashboard"
      ],
      "passes": true,
      "implemented": true,
      "lastTested": "2026-02-12"
    },
    {
      "id": "DASH-001",
      "category": "dashboard-overall",
      "description": "Overall dashboard displays all scorecards",
      "priority": "high",
      "steps": [
        "Navigate to overall dashboard",
        "Verify Total Revenue scorecard displays",
        "Verify Average Revenue scorecard displays",
        "Verify Ticket Resolution % displays",
        "Verify Overall Churn Rate displays",
        "Verify Total Support Tickets displays"
      ],
      "passes": false,
      "implemented": false,
      "lastTested": null
    },
    {
      "id": "NAV-001",
      "category": "navigation",
      "description": "Breadcrumb navigation works across all levels",
      "priority": "medium",
      "steps": [
        "Navigate from Overall to BU",
        "Click breadcrumb to return to Overall",
        "Navigate Overall → BU → Product",
        "Click BU breadcrumb to return to BU level",
        "Verify child scopes reset when parent changes"
      ],
      "passes": false,
      "implemented": false,
      "lastTested": null
    }
  ],
  "summary": {
    "total": 3,
    "passing": 1,
    "failing": 2,
    "notImplemented": 2,
    "coverage": "33%"
  }
}
```

#### Category Values

- `authentication`
- `dashboard-overall`
- `dashboard-bu`
- `dashboard-product`
- `dashboard-subproduct`
- `dashboard-item`
- `navigation`
- `filters`
- `charts`
- `tables`
- `api-integration`
- `error-handling`
- `performance`

---

## 11. Claude Coding Instructions

### ⚠️ CRITICAL: Pre-Coding Requirements

**Before starting ANY coding work:**

1. ✅ **Create `prd.json`** - Initialize feature tracking file
2. ✅ **Create `api_checklist.json`** - Initialize API integration tracking
3. ✅ **Review existing code** - Audit what's already implemented
4. ✅ **Plan feature implementation** - Break down into tasks
5. ✅ **Update tracking files** - Mark features as in-progress

### Development Workflow

#### Step 1: Feature Planning
- Identify feature from PRD
- Create entry in `prd.json` with `"passes": false`
- Create API entries in `api_checklist.json`

#### Step 2: Implementation
- Write component code
- Use mock data if API not ready
- Add "Data Pending Integration" badge
- Test with dummy data

#### Step 3: Testing
- Verify all acceptance criteria
- Test error states
- Test empty states
- Test loading states

#### Step 4: Update Tracking
- Update `prd.json`: `"passes": true`, `"implemented": true`
- Update `api_checklist.json`: mark integration status
- Add `"lastTested"` timestamp

### Code Quality Standards

- **TypeScript** - All code must be typed
- **Component Modularity** - Reusable, single-purpose components
- **Error Boundaries** - Wrap async components
- **Accessibility** - ARIA labels, keyboard navigation
- **Performance** - Lazy loading, code splitting
- **Responsive** - Mobile-first design

---

## 12. Acceptance Criteria

### Must-Have (MVP)

- ✅ Login via Keycloak returns BU mapping
- ✅ User sees only their assigned Business Units
- ✅ Drill-down navigation works across all 5 levels
- ✅ Breadcrumb navigation allows returning to parent levels
- ✅ All graphs render even without API (using mock data)
- ✅ Role-based access control enforced
- ✅ All dashboards load within 2 seconds using mock data
- ✅ Filters work at all applicable levels
- ✅ Error states display gracefully
- ✅ Empty states show appropriate messaging

### Nice-to-Have (Post-MVP)

- ⚡ Export dashboard data to CSV/Excel
- ⚡ Save filter presets
- ⚡ Dark mode support
- ⚡ Custom date range picker
- ⚡ Real-time data updates
- ⚡ Email alerts for high-risk customers
- ⚡ Dashboard customization (drag/drop widgets)

---

## 13. Non-Functional Requirements

### Performance

- **Initial Load** - Dashboard loads in < 2 seconds (mock data)
- **API Response** - 95th percentile < 500ms (real API)
- **Render Time** - Charts render in < 300ms
- **Lazy Loading** - Code-split by route/level

### Security

- **Token Expiration** - Auto-refresh JWT tokens
- **Secure Storage** - Never store secrets in localStorage
- **CORS** - Properly configured on backend
- **XSS Protection** - Sanitize all user inputs
- **HTTPS** - Enforce in production

### Scalability

- **Data Volume** - Support up to 100K customers per item
- **Concurrent Users** - Handle 500+ simultaneous users
- **Caching** - Cache API responses (5-minute TTL)

### Reliability

- **Uptime** - 99.9% availability target
- **Error Logging** - All errors logged to monitoring service
- **Graceful Degradation** - Fall back to cached/mock data on API failure

### Accessibility

- **WCAG 2.1 AA** - Compliance with accessibility standards
- **Keyboard Navigation** - Full keyboard support
- **Screen Readers** - Proper ARIA labels
- **Color Contrast** - Minimum 4.5:1 ratio

---

## 14. Milestones & Timeline

### Phase 1: Foundation (Weeks 1-2)
- Authentication setup
- Overall dashboard
- BU dashboard
- Mock data infrastructure
- `prd.json` and `api_checklist.json` created

### Phase 2: Core Features (Weeks 3-4)
- Product dashboard
- SubProduct dashboard
- Item dashboard
- Filters implementation
- Navigation/breadcrumbs

### Phase 3: Polish & Integration (Weeks 5-6)
- API integration (where ready)
- Error handling
- Loading states
- Performance optimization
- Accessibility audit

### Phase 4: Testing & Launch (Weeks 7-8)
- End-to-end testing
- User acceptance testing
- Bug fixes
- Documentation
- Production deployment

---

## 15. Dependencies

### External Services

- **Keycloak** - Authentication provider
- **PostgreSQL** - Database backend
- **FastAPI** - Backend API server

### Libraries & Frameworks

- React 19
- TypeScript 5+
- Tailwind CSS v4
- Recharts (or ChartJS/ECharts)
- react-simple-maps
- Vite

---

## 16. Open Questions

- [ ] Should we support multi-BU users (users with access to multiple BUs)?
- [ ] What's the data retention policy for historical churn data?
- [ ] Should filters be persisted across sessions?
- [ ] What's the threshold for "high risk" customer classification?
- [ ] Should we support exporting reports?

---

## 17. Success Metrics

### User Engagement
- Daily active users > 80% of total users
- Average session duration > 5 minutes
- Feature adoption rate > 60% across all dashboards

### Performance
- Page load time < 2 seconds (95th percentile)
- Zero critical bugs in production
- API response time < 500ms (95th percentile)

### Business Impact
- Reduce churn identification time by 50%
- Increase early intervention on at-risk customers by 30%
- Enable data-driven decision making for revenue optimization

---

## 18. Glossary

| Term | Definition |
|------|------------|
| **BU** | Business Unit - A distinct division within the organization |
| **Churn Rate** | Percentage of customers who cancel/leave within a time period |
| **Ticket Resolution %** | Percentage of support tickets that have been resolved |
| **Product Item** | The most granular product SKU level |
| **Mock Data** | Static JSON data used for development when API not ready |
| **Drill-Down** | Navigation from high-level to granular views |
| **Breadcrumb** | Navigation UI showing current location in hierarchy |

---

## Document Control

**Approval:**
- [ ] Product Owner
- [ ] Technical Lead
- [ ] UX/UI Designer
- [ ] Backend Team Lead

**Revision History:**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-02-12 | Claude | Initial PRD creation |

---

**END OF DOCUMENT**