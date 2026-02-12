# Customer Health & Revenue Analytics Dashboard

> **AI Assistant Instructions for Project Development**
>
> This document provides comprehensive guidance for Claude Code when working on the Customer Health & Revenue Analytics Dashboard project.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture & Technology Stack](#architecture--technology-stack)
3. [Core Documentation](#core-documentation)
4. [Development Workflow](#development-workflow)
5. [Task Management System](#task-management-system)
6. [Code Quality Standards](#code-quality-standards)
7. [API Integration Strategy](#api-integration-strategy)
8. [Component Development Guidelines](#component-development-guidelines)
9. [Testing Requirements](#testing-requirements)
10. [Common Tasks & Patterns](#common-tasks--patterns)

---

## Project Overview

### What is This Project?

A multi-level analytics dashboard that provides comprehensive insights into customer health, revenue performance, support tickets, churn risk, and geographic distribution across a business portfolio.

### Dashboard Hierarchy

The system supports drill-down navigation across 5 levels:

```
Overall Portfolio → Business Unit → Product → Sub-Product → Product Item
```

Each level displays:
- **Scorecards** - Key performance metrics
- **Charts** - Visual analytics (revenue trends, churn rates, ticket volumes, geography)
- **Filters** - Dynamic filtering (date range, geography, channel, case type, status)
- **Drill-Down Navigation** - Click to explore deeper levels

### Access Control

- Users authenticate via **Keycloak**
- Role-based access control enforces BU-level permissions
- Users see only their assigned Business Units

---

## Architecture & Technology Stack

### Frontend Stack

- **Framework**: Vite + React 19
- **Language**: TypeScript 5+ (strict mode)
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts + react-simple-maps
- **State Management**: React Context API + Custom Hooks
- **HTTP Client**: Fetch API
- **Authentication**: Keycloak integration (planned)
- **Build Tool**: Vite (fast HMR and optimized builds)

### Backend Stack

- **API**: FastAPI (Python)
- **Database**: PostgreSQL
- **Authentication**: Keycloak JWT tokens

### Project Structure

```
revenue-dashboard/
├── frontend/
│   ├── src/
│   │   ├── App.tsx           # Main application component
│   │   ├── main.tsx          # Vite entry point
│   │   ├── index.css         # Global styles
│   │   ├── components/       # React components
│   │   │   ├── common/       # Shared components
│   │   │   │   ├── widgets/  # Reusable widgets (KPICard, Selector)
│   │   │   │   ├── charts/   # Chart components
│   │   │   │   └── layout/   # Layout components (Sidebar, etc.)
│   │   │   ├── features/     # Feature components
│   │   │   │   ├── OverallPortfolio/
│   │   │   │   ├── DrillDown/
│   │   │   │   └── Stage views/
│   │   │   └── storage/      # Data utilities
│   │   ├── hooks/            # Custom React hooks
│   │   ├── utils/            # Utility functions
│   │   ├── types/            # TypeScript types
│   │   ├── mocks/            # Mock data
│   │   ├── services/         # API service layer
│   │   └── config/           # Configuration
│   ├── package.json
│   └── vite.config.ts        # Vite configuration
├── backend/
│   └── src/
├── PRD.md                     # Product Requirements Document
├── FRONTEND_CODING_STANDARDS.md
├── prd.json                   # Feature tracking file
├── api_checklist.json         # API integration status
├── STRUCTURE.md
└── README.md
```

---

## Core Documentation

### Essential Reading

Before starting any development work, familiarize yourself with:

1. **PRD.md** - Complete product requirements, feature specifications, dashboard layouts
2. **FRONTEND_CODING_STANDARDS.md** - Component patterns, TypeScript guidelines, performance rules
3. **prd.json** - Feature implementation tracking
4. **api_checklist.json** - API endpoint integration status

### Quick Reference

| Document | Purpose |
|----------|---------|
| PRD.md | What to build (requirements, acceptance criteria) |
| FRONTEND_CODING_STANDARDS.md | How to build it (code patterns, best practices) |
| prd.json | Implementation status tracking |
| api_checklist.json | API integration checklist |
| STRUCTURE.md | Architecture overview |

---

## Development Workflow

### Pre-Coding Checklist

**⚠️ CRITICAL: Before writing ANY code:**

1. ✅ Read relevant sections of PRD.md
2. ✅ Review existing code to understand current state
3. ✅ Check prd.json for feature status
4. ✅ Check api_checklist.json for API availability
5. ✅ Plan component architecture
6. ✅ Identify which graphs/KPIs to implement

### Implementation Process

#### Step 1: Feature Planning
- Identify feature from PRD.md (sections 5.1 - 5.5)
- Create/update entry in prd.json with `"passes": false`
- Create API entries in api_checklist.json
- Break down into tasks

#### Step 2: Component Development
- Follow component patterns from FRONTEND_CODING_STANDARDS.md
- Use TypeScript with strict type checking
- Implement with mock data if API not ready
- Add "Data Pending Integration" badge for mock data
- Ensure responsive design (mobile-first)

#### Step 3: Testing & Validation
- Test all acceptance criteria from prd.json
- Verify error states, empty states, loading states
- Test with dummy data
- Validate responsive behavior
- Check accessibility (ARIA labels, keyboard nav)

#### Step 4: Update Tracking Files
- Update prd.json: `"passes": true`, `"implemented": true`
- Update api_checklist.json: mark integration status
- Add `"lastTested"` timestamp

### Git Workflow

- Work on feature branches
- Commit frequently with clear messages
- Follow conventional commits format
- Include "Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"

---

## Task Management System

### prd.json - Feature Tracking

**Purpose**: Track implementation status of all features

**Structure**:
```json
{
  "features": [
    {
      "id": "DASH-001",
      "category": "dashboard-overall",
      "description": "Overall dashboard displays all scorecards",
      "priority": "high",
      "steps": [
        "Navigate to overall dashboard",
        "Verify Total Revenue scorecard displays",
        "Verify all other scorecards display"
      ],
      "passes": false,
      "implemented": false,
      "lastTested": null
    }
  ],
  "summary": {
    "total": 1,
    "passing": 0,
    "failing": 1,
    "notImplemented": 1,
    "coverage": "0%"
  }
}
```

**Categories**:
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

### api_checklist.json - API Integration Status

**Purpose**: Track which API endpoints are ready and integrated

**Structure**:
```json
[
  {
    "name": "getOverallRevenue",
    "level": "overall",
    "endpoint": "/api/v1/overall/revenue",
    "status": "ready",
    "integrated": true,
    "lastUpdated": "2026-02-12"
  }
]
```

**Status Values**:
- `"ready"` - API endpoint exists and tested
- `"not_ready"` - API endpoint not yet developed
- `"pending"` - API development in progress
- `"deprecated"` - API no longer used

---

## Code Quality Standards

### TypeScript Rules

**❌ NEVER DO THIS**:
```typescript
// Using 'any'
const data: any = await fetchData();

// Untyped props
function Component(props) { }

// String literals instead of unions
type Status = string;
```

**✅ ALWAYS DO THIS**:
```typescript
// Explicit types
interface DashboardData {
  revenue: number;
  churnRate: number;
}

// Typed props with interface
interface ComponentProps {
  title: string;
  data: DashboardData;
  onAction: (id: string) => void;
}

// Union types
type Status = 'pending' | 'success' | 'error';
```

### Component Patterns

**Component Structure**:
```typescript
'use client'; // Only for client components

import { cn } from '@/lib/utils';
import type { ComponentProps } from '@/types/component.types';

interface ScorecardProps {
  title: string;
  value: string | number;
  className?: string;
}

export function Scorecard({ title, value, className }: ScorecardProps) {
  return (
    <div className={cn("base-classes", className)}>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}
```

### File Organization

- **One component per file** (unless sub-components are internal only)
- **Collocate related files** (Component.tsx, Component.test.tsx, Component.types.ts)
- **Use barrel exports** (index.ts) sparingly
- **Organize types** by domain (api.types.ts, dashboard.types.ts, auth.types.ts)

### Performance Best Practices

```typescript
// ✅ Memoize expensive computations
const sortedData = useMemo(() => {
  return data.sort((a, b) => b.value - a.value);
}, [data]);

// ✅ Use dynamic imports for heavy components
const RevenueChart = dynamic(() => import('@/components/charts/RevenueChart'), {
  loading: () => <Skeleton />,
  ssr: false
});

// ✅ Virtualize long lists
import { useVirtualizer } from '@tanstack/react-virtual';
```

---

## API Integration Strategy

### Mock Data vs Live API

**Environment Variable Control**:
```bash
VITE_USE_MOCK_DATA=true   # Use mock data
VITE_USE_MOCK_DATA=false  # Use real API
```

### When API is NOT Ready

**Requirements**:
1. ⚠️ Render component with dummy JSON data
2. ⚠️ Show **"Data Pending Integration"** badge
3. ⚠️ Log console warning: `"Using mock data for [component name]"`
4. ⚠️ Update `api_checklist.json` with `"status": "not_ready"`

**Mock Data Rules**:
- Place all mock data in `/frontend/src/mocks/data/`
- Organize by level: `/overall`, `/bu`, `/product`, `/subproduct`, `/item`
- Mock data must match API schema exactly
- Use realistic, production-like data

**Example**:
```typescript
// hooks/useDashboardData.ts
export function useDashboardData(level: string, id?: string) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['dashboard', level, id],
    queryFn: () => fetchDashboardData(level, id)
  });

  // Fallback to mock data
  if (!data) {
    console.warn(`Using mock data for ${level} dashboard`);
    return {
      data: mockData[level],
      isLoading: false,
      error: null,
      isMockData: true
    };
  }

  return { data, isLoading, error, isMockData: false };
}
```

### When API IS Ready

**Requirements**:
1. ✅ Integrate live API
2. ✅ Implement proper error handling
3. ✅ Add loading states
4. ✅ Update `api_checklist.json` with `"status": "ready"`, `"integrated": true`

---

## Component Development Guidelines

### Dashboard Implementation Rules

**⚠️ CRITICAL REQUIREMENT**:

**Only implement graphs and KPIs that are explicitly listed in PRD.md sections 5.1 - 5.5.**

#### OVERALL DASHBOARD (Section 5.1)

**Scorecards** (Exactly these 5):
1. Total Revenue
2. Average Revenue
3. Ticket Resolution %
4. Overall Churn Rate
5. Total Support Tickets

**Graphs** (Exactly these 6):
1. Monthly Revenue (Area/Line chart)
2. Open vs Closed Tickets (Bar chart)
3. Overall Churn Distribution (Pie chart)
4. Geographic Customer & Revenue Count (Map)
5. Monthly Churn Rate (Line chart)
6. Monthly Tickets Raised (Bar chart)

**DO NOT**:
- ❌ Add extra graphs not in the PRD
- ❌ Add expandable/collapsible KPIs (all should be static)
- ❌ Add click interactions to KPIs (display only)
- ❌ Create unnecessary visualizations

### Component Requirements

**Every Dashboard Component Must Have**:

1. **Loading State** - Suspense fallbacks for lazy-loaded components
   ```typescript
   <Suspense fallback={<ChartLoader />}>
     <YourChart />
   </Suspense>
   ```

2. **Error State** - User-friendly error messages (within component)
   ```typescript
   if (error) return <div>Error loading data</div>;
   ```

3. **Empty State** - Clear messaging when no data
   ```typescript
   if (!data || data.length === 0) return <EmptyState />;
   ```

4. **Mock Data Console Warning** - Log when using dummy data
   ```typescript
   console.warn('Using mock data for Overall Portfolio');
   ```

5. **Responsive Design** - Mobile, tablet, desktop
   ```typescript
   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
   ```

6. **Accessibility** - ARIA labels, keyboard navigation
   ```typescript
   <button aria-label="Filter by date" tabIndex={0}>
   ```

### Chart Component Pattern

```typescript
// components/charts/RevenueChart.tsx
'use client';

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { RevenueData } from '@/types/dashboard.types';

interface RevenueChartProps {
  data: RevenueData[];
  isLoading?: boolean;
  isMockData?: boolean;
}

export function RevenueChart({ data, isLoading, isMockData }: RevenueChartProps) {
  if (isLoading) return <ChartSkeleton />;
  if (!data || data.length === 0) return <EmptyChartState />;

  return (
    <div className="relative">
      {isMockData && (
        <Badge className="absolute top-2 right-2">
          Data Pending Integration
        </Badge>
      )}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="revenue" stroke="#0ea5e9" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
```

---

## Testing Requirements

### Testing Strategy

**Unit Tests** - For utility functions, hooks
```typescript
// hooks/useAuth.test.ts
describe('useAuth', () => {
  it('returns authenticated status', () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.isAuthenticated).toBe(false);
  });
});
```

**Component Tests** - For UI components
```typescript
// components/Scorecard.test.tsx
describe('Scorecard', () => {
  it('renders title and value', () => {
    render(<Scorecard title="Revenue" value={100000} />);
    expect(screen.getByText('Revenue')).toBeInTheDocument();
  });
});
```

**Integration Tests** - For feature workflows
```typescript
// app/dashboard/__tests__/integration.test.tsx
describe('Dashboard Integration', () => {
  it('loads and displays dashboard data', async () => {
    render(<DashboardPage />);
    await waitFor(() => {
      expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    });
  });
});
```

---

## Common Tasks & Patterns

### Task: Implement a New Dashboard Level

**Steps**:

1. **Check PRD.md** for exact requirements (Section 5.1 - 5.5)
2. **Create feature entry** in prd.json
3. **Check API status** in api_checklist.json
4. **Create page component** in `app/(dashboard)/[level]/page.tsx`
5. **Create scorecards** - Only those listed in PRD
6. **Create charts** - Only those listed in PRD
7. **Add filters** - Date range, geography, channel, etc.
8. **Add navigation** - Breadcrumbs, drill-down links
9. **Add loading/error/empty states**
10. **Test thoroughly** with mock data
11. **Update tracking files** - prd.json, api_checklist.json

### Task: Integrate a New API Endpoint

**Steps**:

1. **Check api_checklist.json** for endpoint status
2. **Update status** to "ready" when backend confirms
3. **Create API client function** in `/lib/api.ts`
4. **Create custom hook** in `/hooks/useDashboardData.ts`
5. **Update component** to use live data
6. **Remove mock data badge**
7. **Update api_checklist.json** with `"integrated": true`
8. **Test error handling**

### Task: Create a Reusable Component

**Steps**:

1. **Define interface** in `/types/component.types.ts`
2. **Create component** in appropriate directory:
   - `/components/ui/` for base UI primitives
   - `/components/charts/` for chart wrappers
   - `/components/dashboard/` for dashboard-specific
3. **Add TypeScript types** for all props
4. **Implement accessibility** (ARIA, keyboard nav)
5. **Make responsive** (mobile-first)
6. **Write tests** in `.test.tsx` file
7. **Document props** with JSDoc comments

### Task: Add Filters

**Pattern**:
```typescript
// hooks/useFilters.ts
export function useFilters() {
  const [filters, setFilters] = useState<FilterState>({
    dateRange: { start: '', end: '' },
    geography: null,
    channel: null
  });

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => setFilters({
    dateRange: { start: '', end: '' },
    geography: null,
    channel: null
  });

  return { filters, updateFilter, clearFilters };
}
```

### Task: Debug Loading/Empty States

**Checklist**:
- [ ] Check if data is undefined vs empty array
- [ ] Verify loading state triggers before data fetch
- [ ] Confirm empty state shows when data.length === 0
- [ ] Test error state with invalid API call
- [ ] Validate skeleton loader matches component layout

---

## Acceptance Criteria (MVP)

**Must-Have Features**:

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

---

## Important Reminders

### ⚠️ Critical Rules

1. **ONLY implement graphs/KPIs listed in PRD.md sections 5.1-5.5**
2. **NO expandable or collapsible components** - all should be static
3. **ALWAYS use TypeScript** - no `any` types
4. **ALWAYS add loading/error/empty states**
5. **ALWAYS update prd.json and api_checklist.json**
6. **ALWAYS use mock data when API not ready**
7. **ALWAYS make components responsive**
8. **ALWAYS add accessibility attributes**

### Before Submitting Code

**Checklist**:
- [ ] TypeScript compiles without errors
- [ ] All tests pass
- [ ] ESLint shows no errors
- [ ] Code is formatted with Prettier
- [ ] No console.log statements (except intentional logging)
- [ ] Component props are typed
- [ ] Loading/error/empty states implemented
- [ ] Responsive on mobile, tablet, desktop
- [ ] Accessible (ARIA labels, keyboard nav)
- [ ] prd.json updated
- [ ] api_checklist.json updated
- [ ] No extra graphs beyond PRD requirements

---

## Getting Help

### Reference Documents

- **PRD.md** - Product requirements and specifications
- **FRONTEND_CODING_STANDARDS.md** - Code patterns and best practices
- **STRUCTURE.md** - Architecture overview
- **README.md** - Project setup and quick start

### Key Principles

1. **Read the PRD first** - Don't assume requirements
2. **Follow existing patterns** - Review existing code
3. **Use type safety** - TypeScript everywhere
4. **Test thoroughly** - Unit, component, integration
5. **Document as you go** - Update tracking files
6. **Ask when unclear** - Better to clarify than assume

---

**Last Updated**: 2026-02-12
**Document Version**: 1.0
**Maintained By**: Development Team

---

**END OF DOCUMENT**
