# Division Level Implementation Plan

> **Status:** Planning Phase
> **Version:** 1.0
> **Last Updated:** February 20, 2026
> **Frontend Module:** Revenue Dashboard - Division Level

---

##  Table of Contents

1. [Overview](#overview)
2. [Current vs. New Hierarchy](#current-vs-new-hierarchy)
3. [Implementation Plan](#implementation-plan)
4. [Component Architecture](#component-architecture)
5. [Data Structures](#data-structures)
6. [API Integration](#api-integration)
7. [Navigation Flow](#navigation-flow)
8. [File Structure](#file-structure)
9. [Implementation Order](#implementation-order)
10. [API Contracts](#api-contracts)

---

## Overview

This document outlines the implementation of a new **Division level** in the Revenue Insights Dashboard investigation hierarchy. Divisions sit between the Overall Dashboard and Business Unit (BU) level, providing intermediate-level analytics and drill-down capabilities.

### Purpose

- Organize portfolio data by business divisions
- Enable division-level analysis and metrics
- Provide stepping stone for drill-down from overall to BU-specific views
- Maintain consistency with existing architectural patterns

---

## Current vs. New Hierarchy

### Current Investigation Flow

\\\
Overall Dashboard 
    
    BU Dashboard (Stage 1)
    
    Product Dashboard (Stage 2)
    
    Sub-Product Dashboard (Stage 3)
    
    Product Item Dashboard (Stage 4)
\\\

### New Investigation Flow (with Division)

\\\
Overall Dashboard
    
    Division Selection (NEW)  Shows all divisions as cards
    
    Division Dashboard (Stage 0)  Shows division-level KPIs and top BUs
    
    BU Dashboard (Stage 1)  Shows BU-level insights
    
    Product Dashboard (Stage 2)
    
    Sub-Product Dashboard (Stage 3)
    
    Product Item Dashboard (Stage 4)
\\\

---

## Implementation Plan

### Phase 1: Data Layer (Types & Hooks)

#### 1.1 Type Definitions
**File:** \src/types/division.ts\ (NEW)

\\\	ypescript
export interface Division {
  division_name: string;
  total_revenue: number;
  total_customer: number;
  total_bu: number;
  total_product: number;
  average_revenue: number;
}

export interface DivisionMetrics extends Division {
  // Extended metrics if needed
}

export interface BUInDivision {
  bu_id: string;
  bu_name: string;
  total_revenue: number;
  total_customer: number;
  total_product: number;
  average_revenue: number;
}

export interface DivisionFilters {
  division_name?: string[];
  date_key?: number[];
  [key: string]: any;
}
\\\

#### 1.2 API Hooks
**Files:** \src/hooks/\

##### \useDivisions.ts\ (NEW)
- Purpose: Fetch all divisions from backend
- API: \POST /subscription_revenue/metrics?level=division\
- Body: \{}\ (no filters)
- Returns: \Division[]\

##### \useDivisionMetrics.ts\ (NEW)
- Purpose: Fetch detailed metrics for a selected division
- API: \POST /subscription_revenue/metrics?level=division\
- Body: \{ division_name: string[], date_key?: number[] }\
- Returns: \DivisionMetrics\

##### \useBUsForDivision.ts\ (NEW)
- Purpose: Fetch all BUs within a division
- API: \POST /subscription_revenue/metrics?level=bu\
- Body: \{ division_name: string[], date_key?: number[] }\
- Returns: \BUInDivision[]\

### Phase 2: UI Components

#### 2.1 Division Cards Component
**Location:** \src/components/common/widgets/DivisionCards/\ (NEW)

**Files:**
- \DivisionCards.tsx\ - Container component listing all division cards
- \DivisionCard.tsx\ - Individual division card component
- \index.ts\ - Export

**Features:**
- Display division name, revenue, customers, BU count, product count
- Card layout with hover effects
- Click handler to navigate to division dashboard
- Consistent styling with existing cards (BusinessUnitCards)

#### 2.2 Division Cards View
**Location:** \src/components/features/DrillDown/DivisionCardsView.tsx\ (NEW)

**Features:**
- Shows all divisions in grid layout
- Gateway to division drill-down
- Breadcrumb: Overall > Divisions
- On division click: Navigate to \Stage0_Division\
- Loading and error states

#### 2.3 Division Dashboard (Stage 0)
**Location:** \src/components/features/Stage0_Division/\ (NEW)

**Main Component:** \Stage0_Division.tsx\

**Sub-components:**
- \TopBUTable.tsx\ - Top BUs by revenue with metrics
- \BURevenueChart.tsx\ - Bar chart of top 10 BUs by revenue
- \DivisionKPIs.tsx\ - KPI cards (Total Revenue, Avg Revenue, Customers, BUs, Products)

**Features:**
- Breadcrumb navigation: Overall > Division Name
- KPI cards for division-level metrics
- Top BUs table (name, revenue, customers, avg revenue)
- Top 10 BUs by revenue bar chart
- Geographic distribution (if available)
- Monthly revenue trend line chart
- Date range filter integration
- Drill-down to BU on table/chart click

**Layout (matching Stage1_BU.tsx):**
\\\

         Breadcrumb Navigation        

   KPI Cards (4-5 metrics)            

  Top BUs Table      BU Revenue Chart

  Geographic Data    Monthly Trends  

\\\

### Phase 3: Integration

#### 3.1 Navigation Flow
- Update \App.tsx\ routing to include division level
- Add drill-down button in Overall Dashboard
- Update breadcrumb hierarchy
- Link division selection to division dashboard
- Link BU selection to BU dashboard (existing Stage 1)

#### 3.2 Filters Integration
- Pass date_key filters to division API calls
- Support division_name filters in BU list
- Maintain filter state across navigation

---

## Component Architecture

### Component Hierarchy

\\\
App.tsx
 OverallDashboard
    Drill Down Button
        DivisionCardsView (NEW)
            DivisionCards (NEW)
               DivisionCard (repeating) (NEW)
               DivisionCard (repeating) (NEW)
               ...
            [User selects division]
                Stage0_Division (NEW)
                    Breadcrumb
                    DivisionKPIs (NEW)
                    TopBUTable (NEW)
                    BURevenueChart (NEW)
                    GeographicDistribution
                    MonthlyTrendChart
                        [User clicks BU]
                            Stage1_BU (existing)
\\\

### Component Props & Interfaces

#### DivisionCard Props
\\\	ypescript
interface DivisionCardProps {
  division: Division;
  onClick?: (division: Division) => void;
  isSelected?: boolean;
}
\\\

#### Stage0_Division Props
\\\	ypescript
interface Stage0DivisionProps {
  divisionName: string;
  filters?: DivisionFilters;
  onBUSelect?: (bu: BUInDivision) => void;
}
\\\

---

## Data Structures

### Division Type
\\\	ypescript
{
  division_name: string;                 // e.g., "Construction, Property & Infrastructure"
  total_revenue: number;                 // e.g., 588578371.99
  total_customer: number;                // e.g., 18187
  total_bu: number;                      // e.g., 3
  total_product: number;                 // e.g., 221
  average_revenue: number;               // e.g., 609.53
}
\\\

### BU in Division Type
\\\	ypescript
{
  bu_id: string;                         // e.g., "BU_500210"
  bu_name: string;                       // e.g., "EG Construction"
  total_revenue: number;                 // e.g., 30624656.54
  total_customer: number;                // e.g., 10869
  total_product: number;                 // e.g., 72
  average_revenue: number;               // e.g., 290.05
}
\\\

---

## API Integration

### Backend Endpoints

#### Get All Divisions
\\\
POST /subscription_revenue/metrics?level=division
Content-Type: application/json
Authorization: Bearer {token}

Body: {}

Response: Division[]
\\\

#### Get Division Metrics (with filters)
\\\
POST /subscription_revenue/metrics?level=division
Content-Type: application/json
Authorization: Bearer {token}

Body: {
  "date_key": [202501, 202504],
  "division_name": ["Construction, Property & Infrastructure"]
}

Response: Division[]
\\\

#### Get BUs in Division
\\\
POST /subscription_revenue/metrics?level=bu
Content-Type: application/json
Authorization: Bearer {token}

Body: {
  "date_key": [202501, 202504],
  "division_name": ["Construction, Property & Infrastructure"]
}

Response: BUInDivision[]
\\\

### Example Responses

#### All Divisions Response
\\\json
[
  {
    "division_name": "Construction, Property & Infrastructure",
    "total_revenue": 588578371.99,
    "total_customer": 18187,
    "total_bu": 3,
    "total_product": 221,
    "average_revenue": 609.5335250476119
  },
  {
    "division_name": "Healthcare & Citizen Welfare",
    "total_revenue": 636243405.86,
    "total_customer": 8336,
    "total_bu": 1,
    "total_product": 286,
    "average_revenue": 1317.2414057207689
  }
]
\\\

#### Division Metrics Response (filtered)
\\\json
[
  {
    "division_name": "Construction, Property & Infrastructure",
    "total_revenue": 100605239.01,
    "total_customer": 14585,
    "total_bu": 3,
    "total_product": 221,
    "average_revenue": 812.098827199858
  }
]
\\\

#### BUs in Division Response
\\\json
[
  {
    "bu_id": "BU_500210",
    "bu_name": "EG Construction",
    "total_revenue": 30624656.54,
    "total_customer": 10869,
    "total_product": 72,
    "average_revenue": 290.0529113588362
  }
]
\\\

---

## Navigation Flow

### User Journey: Overall  Division  BU

\\\
1. User views Overall Dashboard
   
2. Clicks "Drill Down" or "Explore" button
   
3. Sees DivisionCardsView with all divisions
    Card 1: Construction, Property & Infrastructure
    Card 2: Healthcare & Citizen Welfare
    ...
   
4. Clicks a division card
   
5. Navigates to Stage0_Division
    Breadcrumb: Overall > Construction, Property & Infrastructure
    KPI Cards: Revenue, Avg Revenue, Customers, BUs, Products
    Top BUs Table with metrics
    BU Revenue Bar Chart
   
6. Clicks a BU (from table or chart)
   
7. Navigates to Stage1_BU (existing flow)
    BU Dashboard with products, etc.
\\\

---

## File Structure

### New Files to Create

\\\
frontend/src/
 types/
    division.ts                              [NEW]

 hooks/
    useDivisions.ts                          [NEW]
    useDivisionMetrics.ts                    [NEW]
    useBUsForDivision.ts                     [NEW]

 components/
    common/widgets/
       DivisionCards/                       [NEW FOLDER]
           DivisionCards.tsx                [NEW]
           DivisionCard.tsx                 [NEW]
           index.ts                         [NEW]
   
    features/
        DrillDown/
           DivisionCardsView.tsx            [NEW]
       
        Stage0_Division/                     [NEW FOLDER]
            Stage0_Division.tsx              [NEW]
            DivisionKPIs.tsx                 [NEW]
            TopBUTable.tsx                   [NEW]
            BURevenueChart.tsx               [NEW]
            index.ts                         [NEW]

 [Other existing files remain unchanged]
\\\

### Files to Modify (Minimal)

- \App.tsx\ - Add routes/navigation for division level
- \src/components/index.ts\ - Export new components if centralized
- Filter/state management if using context or store

---

## Implementation Order

### Priority 1: Foundation (Complete First)
1.  Create \	ypes/division.ts\ with all TypeScript interfaces
2.  Create \hooks/useDivisions.ts\ for fetching all divisions
3.  Create \hooks/useDivisionMetrics.ts\ for division-specific metrics
4.  Create \hooks/useBUsForDivision.ts\ for BUs in division

### Priority 2: UI Components (Build Next)
5.  Create \DivisionCard.tsx\ - Individual card component
6.  Create \DivisionCards.tsx\ - Container for all division cards
7.  Create \DivisionCardsView.tsx\ - Full selection view
8.  Create \DivisionKPIs.tsx\ - KPI cards for stage 0

### Priority 3: Dashboard (Integrate)
9.  Create \Stage0_Division.tsx\ - Main dashboard component
10.  Create \TopBUTable.tsx\ - BU metrics table
11.  Create \BURevenueChart.tsx\ - Top BUs chart

### Priority 4: Integration (Connect Everything)
12.  Update \App.tsx\ with division routes
13.  Test navigation flow Overall  Division  BU
14.  Verify API calls and data flow

---

## API Contracts

### Request/Response Mapping

| Component | API Endpoint | Method | Request Body | Response |
|-----------|--------------|--------|--------------|----------|
| DivisionCards | \/subscription_revenue/metrics?level=division\ | POST | \{}\ | \Division[]\ |
| DivisionCardsView | \/subscription_revenue/metrics?level=division\ | POST | \{ division_name, date_key }\ | \Division[]\ |
| Stage0_Division (KPIs) | \/subscription_revenue/metrics?level=division\ | POST | \{ division_name, date_key }\ | \DivisionMetrics\ |
| TopBUTable | \/subscription_revenue/metrics?level=bu\ | POST | \{ division_name, date_key }\ | \BUInDivision[]\ |
| BURevenueChart | \/subscription_revenue/metrics?level=bu\ | POST | \{ division_name, date_key }\ | \BUInDivision[]\ |

---

## Key Design Decisions

### 1. **Reuse Existing Patterns**
- Follow \Stage1_BU.tsx\ component structure and layout
- Use same KPI card components and styling
- Maintain consistent color scheme and responsive design

### 2. **API-First Approach**
- All data fetched from backend
- No hardcoded division names
- Support for date range and other filters

### 3. **Progressive Disclosure**
- Overall view  Select division  Drill into division details  Select BU  Existing flow
- Clear navigation breadcrumbs at each level
- Easy back-navigation

### 4. **Code Organization**
- Separate hooks for each API call (single responsibility)
- Component-specific sub-components in feature folders
- Type definitions centralized in types/ directory

---

## Testing Strategy

### Unit Tests
- \useDivisions.ts\ - Mock API responses
- \DivisionCard.tsx\ - Component rendering and props
- \DivisionCards.tsx\ - List rendering and click handlers

### Integration Tests
- Navigation from Overall  DivisionCardsView  Stage0_Division
- Filter propagation through API calls
- Data consistency across components

### E2E Tests (Playwright)
- User selects division and views dashboard
- User drills down to BU
- Filters apply correctly at division level

---

## Timeline & Effort Estimate

| Phase | Task | Effort | Days |
|-------|------|--------|------|
| 1 | Types & Hooks | 2-3 hours | 0.5 |
| 2 | Division Cards | 4-6 hours | 1 |
| 2 | DivisionCardsView | 2-3 hours | 0.5 |
| 3 | Stage0_Division & Sub-components | 6-8 hours | 1.5 |
| 4 | Integration & Routing | 3-4 hours | 0.5 |
| 4 | Testing & Bug Fixes | 4-6 hours | 1 |
| **TOTAL** | | **21-30 hours** | **5 days** |

---

## Success Criteria

-  All divisions display in cards with correct metrics
-  Click division card navigates to division dashboard
-  Division dashboard shows all required KPIs and charts
-  Top BUs table displays correct data sorted by revenue
-  BU revenue chart shows top 10 BUs
-  Filters work correctly at division level
-  Navigation breadcrumb is accurate
-  Drill-down from division to BU works seamlessly
-  Responsive design works on all breakpoints
-  No console errors or warnings

---

## Notes & Assumptions

- Backend API is fully implemented and tested
- Authentication tokens are automatically managed by existing auth context
- Date filter logic follows existing patterns
- Geographic distribution data available if needed
- Monthly trend data available for division level

---

## Rollback Plan

If issues arise:
1. Keep all changes in feature branch
2. Maintain existing Overall  BU flow untouched
3. Gate new division level behind feature flag if needed
4. Revert specific components without affecting overall dashboard

---

**Document Status:** Ready for Implementation
**Next Step:** Begin Priority 1 - Create type definitions and hooks
