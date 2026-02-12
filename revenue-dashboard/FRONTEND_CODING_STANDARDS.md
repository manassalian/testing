# Frontend Coding Standards

**Customer Health & Revenue Analytics Dashboard**

---

## Table of Contents

1. [Technology Stack](#1-technology-stack)
2. [Project Structure](#2-project-structure)
3. [Component Architecture](#3-component-architecture)
4. [Hooks Guidelines](#4-hooks-guidelines)
5. [TypeScript Standards](#5-typescript-standards)
6. [State Management](#6-state-management)
7. [Styling Guidelines](#7-styling-guidelines)
8. [Performance Optimization](#8-performance-optimization)
9. [Testing Strategy](#9-testing-strategy)
10. [Accessibility](#10-accessibility)
11. [Code Review Checklist](#11-code-review-checklist)

---

## 1. Technology Stack

### Core Technologies

- **Framework:** Next.js 14+ (App Router)
- **UI Library:** React 19
- **Language:** TypeScript 5+
- **Styling:** Tailwind CSS v4
- **Charts:** Recharts + react-simple-maps
- **Authentication:** Keycloak
- **HTTP Client:** Fetch API / Axios
- **State Management:** React Context + React Query/SWR

### Development Tools

- **Linting:** ESLint with Next.js config
- **Formatting:** Prettier
- **Testing:** Jest + React Testing Library
- **Type Checking:** TypeScript strict mode
- **Git Hooks:** Husky + lint-staged

---

## 2. Project Structure

```
/revenue-dashboard
├── /app                      # Next.js App Router
│   ├── /(auth)              # Auth route group
│   │   ├── login/
│   │   └── logout/
│   ├── /(dashboard)         # Dashboard route group
│   │   ├── layout.tsx       # Dashboard layout wrapper
│   │   ├── page.tsx         # Overall dashboard
│   │   ├── bu/
│   │   │   └── [id]/
│   │   │       └── page.tsx # BU dashboard
│   │   ├── product/
│   │   ├── subproduct/
│   │   └── item/
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   └── error.tsx            # Global error boundary
│
├── /components              # Reusable components
│   ├── /ui                  # Base UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Badge.tsx
│   ├── /charts              # Chart components
│   │   ├── LineChart.tsx
│   │   ├── BarChart.tsx
│   │   ├── PieChart.tsx
│   │   ├── MapChart.tsx
│   │   └── ChartContainer.tsx
│   ├── /dashboard           # Dashboard-specific
│   │   ├── Scorecard.tsx
│   │   ├── FilterBar.tsx
│   │   ├── DataTable.tsx
│   │   └── RiskIndicator.tsx
│   ├── /layout              # Layout components
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   ├── Breadcrumbs.tsx
│   │   └── Footer.tsx
│   └── /features            # Feature components
│       ├── AuthProvider.tsx
│       └── FilterProvider.tsx
│
├── /hooks                   # Custom hooks
│   ├── useAuth.ts
│   ├── useFilters.ts
│   ├── useDashboardData.ts
│   ├── useBreakpoint.ts
│   └── useLocalStorage.ts
│
├── /lib                     # Utility libraries
│   ├── api.ts               # API client setup
│   ├── auth.ts              # Auth utilities
│   ├── utils.ts             # General utilities
│   └── cn.ts                # Class name merger
│
├── /types                   # TypeScript types
│   ├── api.types.ts
│   ├── dashboard.types.ts
│   ├── auth.types.ts
│   └── common.types.ts
│
├── /mocks                   # Mock data
│   ├── /data
│   │   ├── /overall
│   │   ├── /bu
│   │   ├── /product
│   │   ├── /subproduct
│   │   └── /item
│   └── handlers.ts          # MSW handlers (if using)
│
├── /context                 # React contexts
│   ├── AuthContext.tsx
│   ├── FilterContext.tsx
│   └── ThemeContext.tsx
│
├── /config                  # Configuration files
│   ├── site.config.ts       # Site metadata
│   └── api.config.ts        # API endpoints
│
└── /public                  # Static assets
    ├── /images
    └── /icons
```

---

## 3. Component Architecture

### 3.1 Component Types

#### Server Components (Default)
```typescript
// app/dashboard/page.tsx
export default async function DashboardPage() {
  // Server-side data fetching
  const data = await fetchDashboardData();

  return (
    <div>
      <StaticContent data={data} />
    </div>
  );
}
```

#### Client Components
```typescript
// components/dashboard/FilterBar.tsx
'use client';

import { useState } from 'react';

export function FilterBar() {
  const [filters, setFilters] = useState({});

  return (
    <div>
      {/* Interactive UI */}
    </div>
  );
}
```

### 3.2 Component Structure

```typescript
// components/dashboard/Scorecard.tsx
'use client';

import { cn } from '@/lib/utils';
import type { ScorecardProps } from '@/types/dashboard.types';

interface ScorecardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: 'up' | 'down' | 'neutral';
  className?: string;
}

export function Scorecard({
  title,
  value,
  subtitle,
  trend = 'neutral',
  className
}: ScorecardProps) {
  return (
    <div className={cn(
      "rounded-lg border bg-card p-6 shadow-sm",
      className
    )}>
      <h3 className="text-sm font-medium text-muted-foreground">
        {title}
      </h3>
      <div className="mt-2 flex items-baseline gap-2">
        <p className="text-3xl font-bold">{value}</p>
        {trend !== 'neutral' && (
          <TrendIndicator trend={trend} />
        )}
      </div>
      {subtitle && (
        <p className="mt-1 text-xs text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// Sub-component for internal use only
function TrendIndicator({ trend }: { trend: 'up' | 'down' }) {
  // Implementation
}
```

### 3.3 Component Naming Conventions

- **PascalCase** for component files and names
- **Descriptive names** that indicate purpose
- **Avoid generic names** like `Component1`, `Wrapper`
- **Collocate related files**:
  ```
  /Scorecard
    ├── Scorecard.tsx
    ├── Scorecard.test.tsx
    └── Scorecard.types.ts
  ```

### 3.4 Component Composition

```typescript
// ✅ GOOD: Composition pattern
export function Dashboard() {
  return (
    <DashboardLayout>
      <DashboardHeader />
      <DashboardFilters />
      <DashboardContent>
        <ScorecardGrid />
        <ChartsSection />
      </DashboardContent>
    </DashboardLayout>
  );
}

// ❌ BAD: Monolithic component
export function Dashboard() {
  return (
    <div>
      {/* 500 lines of JSX */}
    </div>
  );
}
```

---

## 4. Hooks Guidelines

### 4.1 Custom Hook Patterns

```typescript
// hooks/useDashboardData.ts
import { useQuery } from '@tanstack/react-query';
import { fetchDashboardData } from '@/lib/api';
import type { DashboardLevel } from '@/types/dashboard.types';

interface UseDashboardDataOptions {
  level: DashboardLevel;
  id?: string;
  filters?: Record<string, any>;
}

export function useDashboardData({
  level,
  id,
  filters
}: UseDashboardDataOptions) {
  const queryKey = ['dashboard', level, id, filters];

  const {
    data,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey,
    queryFn: () => fetchDashboardData(level, id, filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: !!id // Only fetch if id exists
  });

  return {
    data: data ?? mockData[level], // Fallback to mock data
    isLoading,
    error,
    refetch,
    isMockData: !data
  };
}
```

### 4.2 Hook Naming

- **Prefix with `use`**: `useAuth`, `useFilters`
- **Descriptive purpose**: `useDashboardData`, not `useData`
- **Return object destructuring**: Return objects, not arrays (except for useState-like patterns)

### 4.3 Hook Organization

```typescript
// ✅ GOOD: Single responsibility
function useAuth() { /* auth logic */ }
function useUser() { /* user data logic */ }

// ❌ BAD: Multiple concerns
function useAuthAndUserAndProfile() { /* too much */ }
```

### 4.4 Common Hook Patterns

#### Authentication Hook
```typescript
// hooks/useAuth.ts
export function useAuth() {
  const { user, token, logout } = useContext(AuthContext);

  const isAuthenticated = !!token;
  const hasRole = (role: string) => user?.roles?.includes(role);

  return {
    user,
    token,
    isAuthenticated,
    hasRole,
    logout
  };
}
```

#### Filter Hook
```typescript
// hooks/useFilters.ts
export function useFilters() {
  const [filters, setFilters] = useState<FilterState>({});

  const updateFilter = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => setFilters({});

  return {
    filters,
    updateFilter,
    clearFilters
  };
}
```

#### Responsive Hook
```typescript
// hooks/useBreakpoint.ts
export function useBreakpoint() {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>('lg');

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) setBreakpoint('sm');
      else if (width < 768) setBreakpoint('md');
      else if (width < 1024) setBreakpoint('lg');
      else setBreakpoint('xl');
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return {
    breakpoint,
    isMobile: breakpoint === 'sm',
    isTablet: breakpoint === 'md',
    isDesktop: ['lg', 'xl'].includes(breakpoint)
  };
}
```

---

## 5. TypeScript Standards

### 5.1 Type Organization

```typescript
// types/dashboard.types.ts
export type DashboardLevel =
  | 'overall'
  | 'bu'
  | 'product'
  | 'subproduct'
  | 'item';

export interface Scorecard {
  id: string;
  title: string;
  value: number;
  subtitle?: string;
  trend?: TrendDirection;
}

export type TrendDirection = 'up' | 'down' | 'neutral';

export interface DashboardData {
  level: DashboardLevel;
  scorecards: Scorecard[];
  charts: Chart[];
  filters: FilterConfig;
}

// API Response Types
export namespace API {
  export interface Response<T> {
    data: T;
    status: number;
    message: string;
  }

  export interface ErrorResponse {
    error: string;
    code: string;
    details?: Record<string, any>;
  }
}
```

### 5.2 Type Safety Rules

```typescript
// ✅ GOOD: Explicit types
interface Props {
  title: string;
  count: number;
  onAction: (id: string) => void;
}

// ❌ BAD: Using any
interface Props {
  data: any;
  callback: any;
}

// ✅ GOOD: Union types
type Status = 'pending' | 'success' | 'error';

// ❌ BAD: String type
type Status = string;

// ✅ GOOD: Generic constraints
function fetchData<T extends object>(endpoint: string): Promise<T> {
  // Implementation
}

// ❌ BAD: Overly generic
function fetchData<T>(endpoint: string): Promise<T> {
  // Implementation
}
```

### 5.3 Type Guards

```typescript
// types/guards.ts
export function isError(value: unknown): value is Error {
  return value instanceof Error;
}

export function isDashboardData(value: unknown): value is DashboardData {
  return (
    typeof value === 'object' &&
    value !== null &&
    'level' in value &&
    'scorecards' in value
  );
}

// Usage
try {
  const data = await fetchData();
  if (isDashboardData(data)) {
    // TypeScript knows data is DashboardData here
  }
} catch (error) {
  if (isError(error)) {
    console.error(error.message);
  }
}
```

### 5.4 Utility Types

```typescript
// types/common.types.ts
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredKeys<T> = {
  [K in keyof T]-?: {} extends Pick<T, K> ? never : K
}[keyof T];

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// Usage
interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

type UserUpdate = Optional<User, 'id'>; // id is optional, others required
type PartialUser = DeepPartial<User>; // All fields optional
```

---

## 6. State Management

### 6.1 Local State (useState)

```typescript
// ✅ GOOD: Simple local state
function FilterBar() {
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  return (/* JSX */);
}
```

### 6.2 Context API

```typescript
// context/AuthContext.tsx
'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '@/types/auth.types';

interface AuthContextValue {
  user: User | null;
  token: string | null;
  login: (credentials: Credentials) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const storedToken = localStorage.getItem('auth_token');
    if (storedToken) {
      validateToken(storedToken).then(setUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: Credentials) => {
    const { user, token } = await authenticateUser(credentials);
    setUser(user);
    setToken(token);
    localStorage.setItem('auth_token', token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('auth_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
```

### 6.3 Server State (React Query)

```typescript
// lib/queries.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export function useDashboardQuery(level: DashboardLevel, id: string) {
  return useQuery({
    queryKey: ['dashboard', level, id],
    queryFn: () => fetchDashboardData(level, id),
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000
  });
}

export function useUpdateFiltersMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateFilters,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
    }
  });
}
```

---

## 7. Styling Guidelines

### 7.1 Tailwind CSS Usage

```typescript
// ✅ GOOD: Utility-first approach
<div className="flex items-center gap-4 rounded-lg bg-white p-6 shadow-sm">
  <h2 className="text-xl font-semibold">Title</h2>
</div>

// ❌ BAD: Inline styles
<div style={{ display: 'flex', padding: '24px' }}>
  <h2 style={{ fontSize: '20px' }}>Title</h2>
</div>
```

### 7.2 Class Name Management

```typescript
// lib/cn.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Usage
<div className={cn(
  "base-styles",
  isActive && "active-styles",
  className // Allow prop override
)}>
```

### 7.3 Responsive Design

```typescript
// ✅ GOOD: Mobile-first responsive
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>

// Breakpoint reference:
// sm: 640px
// md: 768px
// lg: 1024px
// xl: 1280px
// 2xl: 1536px
```

### 7.4 Theme Configuration

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          500: '#0ea5e9',
          900: '#0c4a6e',
        },
        danger: '#ef4444',
        success: '#10b981',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
};

export default config;
```

---

## 8. Performance Optimization

### 8.1 Code Splitting

```typescript
// app/dashboard/page.tsx
import dynamic from 'next/dynamic';

// Lazy load heavy chart components
const RevenueChart = dynamic(() => import('@/components/charts/RevenueChart'), {
  loading: () => <ChartSkeleton />,
  ssr: false // Disable SSR for client-only components
});

export default function Dashboard() {
  return (
    <div>
      <Suspense fallback={<ChartSkeleton />}>
        <RevenueChart />
      </Suspense>
    </div>
  );
}
```

### 8.2 Memoization

```typescript
// ✅ GOOD: Memoize expensive computations
const sortedData = useMemo(() => {
  return data.sort((a, b) => b.value - a.value);
}, [data]);

const handleFilter = useCallback((value: string) => {
  setFilter(value);
}, []);

// ❌ BAD: Unnecessary memoization
const simpleValue = useMemo(() => props.value * 2, [props.value]);
```

### 8.3 Virtualization

```typescript
// For large lists/tables
import { useVirtualizer } from '@tanstack/react-virtual';

export function CustomerTable({ customers }: { customers: Customer[] }) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: customers.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
  });

  return (
    <div ref={parentRef} className="h-[600px] overflow-auto">
      <div style={{ height: `${virtualizer.getTotalSize()}px` }}>
        {virtualizer.getVirtualItems().map(virtualRow => (
          <CustomerRow
            key={customers[virtualRow.index].id}
            customer={customers[virtualRow.index]}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              transform: `translateY(${virtualRow.start}px)`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
```

### 8.4 Image Optimization

```typescript
import Image from 'next/image';

// ✅ GOOD: Next.js Image component
<Image
  src="/logo.png"
  alt="Company Logo"
  width={200}
  height={50}
  priority // For above-the-fold images
/>

// ❌ BAD: Regular img tag
<img src="/logo.png" alt="Company Logo" />
```

---

## 9. Testing Strategy

### 9.1 Component Testing

```typescript
// components/dashboard/Scorecard.test.tsx
import { render, screen } from '@testing-library/react';
import { Scorecard } from './Scorecard';

describe('Scorecard', () => {
  it('renders title and value', () => {
    render(
      <Scorecard
        title="Total Revenue"
        value={100000}
      />
    );

    expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    expect(screen.getByText('100000')).toBeInTheDocument();
  });

  it('displays trend indicator when provided', () => {
    render(
      <Scorecard
        title="Revenue"
        value={100}
        trend="up"
      />
    );

    expect(screen.getByTestId('trend-indicator')).toBeInTheDocument();
  });
});
```

### 9.2 Hook Testing

```typescript
// hooks/useAuth.test.ts
import { renderHook, act } from '@testing-library/react';
import { useAuth } from './useAuth';

describe('useAuth', () => {
  it('returns authenticated status', () => {
    const { result } = renderHook(() => useAuth());

    expect(result.current.isAuthenticated).toBe(false);
  });

  it('handles login', async () => {
    const { result } = renderHook(() => useAuth());

    await act(async () => {
      await result.current.login({
        username: 'test',
        password: 'password'
      });
    });

    expect(result.current.isAuthenticated).toBe(true);
  });
});
```

### 9.3 Integration Testing

```typescript
// app/dashboard/__tests__/integration.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DashboardPage from '../page';

describe('Dashboard Integration', () => {
  it('loads and displays dashboard data', async () => {
    render(<DashboardPage />);

    await waitFor(() => {
      expect(screen.getByText('Total Revenue')).toBeInTheDocument();
    });
  });

  it('applies filters when selected', async () => {
    const user = userEvent.setup();
    render(<DashboardPage />);

    const filterButton = screen.getByRole('button', { name: /filter/i });
    await user.click(filterButton);

    // Assert filtered results
  });
});
```

---

## 10. Accessibility

### 10.1 Semantic HTML

```typescript
// ✅ GOOD: Semantic elements
<nav>
  <ul>
    <li><a href="/">Home</a></li>
  </ul>
</nav>

<main>
  <h1>Dashboard</h1>
  <section>
    <h2>Scorecards</h2>
  </section>
</main>

// ❌ BAD: Div soup
<div>
  <div>
    <div><a href="/">Home</a></div>
  </div>
</div>
```

### 10.2 ARIA Labels

```typescript
<button
  aria-label="Close modal"
  aria-describedby="modal-description"
  onClick={onClose}
>
  <XIcon />
</button>

<div
  role="region"
  aria-labelledby="dashboard-title"
  aria-live="polite"
>
  <h2 id="dashboard-title">Revenue Dashboard</h2>
  {/* Dynamic content */}
</div>
```

### 10.3 Keyboard Navigation

```typescript
function FilterDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen]);

  return (
    <div ref={dropdownRef} role="menu" tabIndex={0}>
      {/* Dropdown content */}
    </div>
  );
}
```

### 10.4 Focus Management

```typescript
function Modal({ isOpen, onClose }: ModalProps) {
  const firstFocusableRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen && firstFocusableRef.current) {
      firstFocusableRef.current.focus();
    }
  }, [isOpen]);

  return (
    <dialog open={isOpen} aria-modal="true">
      <button ref={firstFocusableRef} onClick={onClose}>
        Close
      </button>
      {/* Modal content */}
    </dialog>
  );
}
```

---

## 11. Code Review Checklist

### Pre-Commit Checklist

- [ ] TypeScript compiles without errors (`npm run type-check`)
- [ ] All tests pass (`npm test`)
- [ ] ESLint shows no errors (`npm run lint`)
- [ ] Code is formatted with Prettier (`npm run format`)
- [ ] No console.log statements (except intentional logging)
- [ ] No commented-out code blocks
- [ ] All imports are used
- [ ] Component props are typed
- [ ] Error boundaries are in place

### Component Review

- [ ] Component has single responsibility
- [ ] Props interface is defined
- [ ] No business logic in presentational components
- [ ] Proper use of server vs client components
- [ ] Loading and error states handled
- [ ] Accessible markup (ARIA labels, keyboard nav)
- [ ] Responsive on all breakpoints
- [ ] No hardcoded strings (use constants/i18n)

### Performance Review

- [ ] No unnecessary re-renders
- [ ] Heavy computations are memoized
- [ ] Images use Next.js Image component
- [ ] Large lists use virtualization
- [ ] Dynamic imports for code splitting
- [ ] API calls are debounced if needed

### Security Review

- [ ] No sensitive data in client-side code
- [ ] User inputs are sanitized
- [ ] API tokens stored securely
- [ ] HTTPS enforced in production
- [ ] CORS configured properly

---

## Document Control

**Version:** 1.0
**Last Updated:** 2026-02-12
**Maintained by:** Development Team

**Revision History:**

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-02-12 | Initial coding standards document |

---

**END OF DOCUMENT**
