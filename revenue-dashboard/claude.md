# CLAUDE.md
 
This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.
 
## Project Overview
 
Revenue Insights Dashboard - A multi-stage diagnostic system for deep-dive revenue investigation and churn analysis. This application provides a progressive disclosure interface to analyze portfolio health from global portfolio level down to individual customer items across 6 investigation stages (Stage 0-5).
 
## Tech Stack
 
**Frontend:**
- React 19 + TypeScript + Vite
- Tailwind CSS 4.0 (glassmorphism aesthetic)
- State: Zustand for global state, React Query (@tanstack/react-query) for server state
- Auth: Keycloak (keycloak-js)
- Charts: Recharts, react-simple-maps, custom SVG implementations
 
**Backend:**
- FastAPI (Python 3.11+)
- SQLAlchemy 2.0 (async) with asyncpg
- PostgreSQL database
- Keycloak integration for authentication
 
## Development Commands
 
### Frontend (React/Vite)
```bash
cd revenue-dashboard/frontend
npm install
npm run dev                    # Development server (port 5173)
npm run build                  # Production build
npm run preview                # Preview production build
 
# E2E Testing (Playwright)
npm run test:e2e               # Run all E2E tests
npm run test:e2e:ui            # Run with UI
npm run test:e2e:headed        # Run in headed mode
npm run test:e2e:debug         # Debug mode
npm run test:e2e:auth          # Run auth tests only
npm run test:e2e:date          # Run date filter tests
npm run test:e2e:consistency   # Run data consistency tests
npm run playwright:install     # Install Playwright browsers
```
 
### Backend (FastAPI)
```bash
cd revenue-dashboard/backend
pip install -r requirements.txt
 
# Development
uvicorn app.main:app --reload --port 8000
 
# Testing (if pytest is configured)
pytest                         # Run all tests
pytest app/tests/              # Run specific test directory
pytest -v                      # Verbose output
pytest -k "test_name"          # Run specific test
```
 
## Architecture & Code Structure
 
### Frontend Architecture
 
**Multi-Stage Investigation Hierarchy:**
- **Stage 0**: Global Portfolio Overview - All Business Units
- **Stage 1**: BU Diagnostic - Products within Business Unit
- **Stage 2**: Product Deep-Dive - Sub-products/Modules
- **Stage 3**: Sub-Product Audit - Product Items distribution
- **Stage 4**: Item Risk Console - Customer matrix analysis
- **Stage 5**: Customer Inspector - Individual account investigation
 
**Directory Structure:**
```
frontend/src/
├── components/
│   ├── common/          # Reusable components
│   │   ├── charts/      # Chart components (90+ charts)
│   │   ├── widgets/     # KPI cards, selectors, filters
│   │   ├── layout/      # Layout components (BentoGrid, DashboardSection)
│   │   └── loaders/     # Loading states
│   ├── features/        # Stage-specific views
│   │   ├── Landing/
│   │   ├── Investigation/
│   │   ├── DrillDown/
│   │   ├── ProductDashboard/
│   │   └── Stage5_Customer/
│   └── storage/         # Legacy/specialized components
├── hooks/               # 90+ custom React hooks for data fetching
├── services/
│   ├── api/            # API client layer (client.ts, backendApi.ts)
│   ├── auth/           # Keycloak authentication
│   ├── mapper/         # Data transformation utilities
│   └── types/          # TypeScript type definitions
└── App.tsx             # Main application shell
```
 
**Data Fetching Pattern:**
All data fetching follows a consistent pattern using custom hooks with React Query:
```typescript
// Component → Hook → API Service → Backend or Mock Data
 
// Example:
<Dashboard />
  ↓ uses
useBusinessUnits()
  ↓ calls (via React Query)
backendApi.getBusinessUnits()
  ↓ returns
API response (controlled by VITE_USE_MOCK_DATA env var)
```
 
### Backend Architecture
 
**Layered Architecture:**
```
backend/app/
├── main.py              # FastAPI app initialization, CORS, DB lifecycle
├── config.py            # Pydantic settings (loads from .env)
├── api/v1/
│   ├── router.py        # Aggregates all endpoint routers
│   └── endpoints/       # API endpoint handlers (auth, bu, product, customer, etc.)
├── services/            # Business logic layer
├── repositories/        # Database access layer (queries)
├── models/              # SQLAlchemy models
│   ├── silver_layer.py  # Dimension & fact tables
│   ├── bronze_layer.py  # Raw data models
│   ├── gold_layer.py    # Aggregated/denormalized models
│   └── ml_layer.py      # ML/prediction models
├── schemas/             # Pydantic schemas for API validation
├── db/
│   ├── session.py       # Database connection & session management
│   └── db_init.py       # Table creation & initialization
└── util/                # Helper utilities (token, user)
```
 
**Database Schema (PostgreSQL - `churn_analytics` schema):**
 
Dimension Tables (Star Schema):
- `dim_division` - Business divisions
- `dim_bu` - Business units (FK to division)
- `dim_product` - Product hierarchy (product_name, sub_product_name, product_item_name)
- `dim_customer` - Customer master data
- `dim_date` - Date dimension (year, month, quarter)
- `dim_geography` - Country/region data
 
Fact Table:
- `fact_subscription_revenue` - Revenue facts (composite PK: date_key, customer_key, product_key, bu_id)
 
Bridge Tables:
- `user_bu_mapping` - User access to BUs (for row-level security)
- `user_account` - User authentication data
- `fact_customer_product_bu` - Customer-product-BU relationships
 
Materialized Views:
- `mv_subscription_revenue` - Pre-aggregated revenue metrics
 
**Key Backend Patterns:**
 
1. **Repository Pattern**: All database queries are in `repositories/` modules
2. **Service Layer**: Business logic in `services/` modules
3. **Async Everything**: All DB operations use SQLAlchemy async with asyncpg
4. **Dependency Injection**: FastAPI dependencies for auth, DB sessions
5. **Error Handling**: Custom `ExternalServiceException` for 502/503/504 errors
 
### Authentication Flow
 
1. Frontend uses Keycloak.js for authentication
2. Keycloak returns access token
3. Frontend exchanges Keycloak token for backend JWT via `/auth/keycloak-callback`
4. Backend JWT stored in localStorage as `auth_token`
5. All API requests include JWT in Authorization header
6. Backend validates JWT and enforces BU-level authorization via `user_bu_mapping`
 
## Environment Configuration
 
### Frontend (.env)
```bash
VITE_USE_MOCK_DATA=false              # true for demo data, false for real API
VITE_API_BASE_URL=http://localhost:8000  # Backend API URL
VITE_KEYCLOAK_URL=                    # Keycloak server URL
VITE_KEYCLOAK_REALM=                  # Keycloak realm
VITE_KEYCLOAK_CLIENT_ID=              # Keycloak client ID
```
 
### Backend (.env)
Located in `revenue-dashboard/backend/.env`:
```bash
# Database
DB_HOSTNAME=localhost
DB_USER=postgres
DB_PASSWORD=
DB_PORT=5432
DBNAME=revenue_db
 
# Auth
SECRET_KEY=
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
TOKEN_EXPIRY_TIME=30
COOKIE_EXPIRE_TIME=86400
 
# Keycloak
KEYCLOAK_SERVER_URL=
KEYCLOAK_REALM=
KEYCLOAK_CLIENT_ID=
KEYCLOAK_CLIENT_SECRET=
ENCRYPTION_KEY=
 
# CORS
FRONTEND_CORS_URL=http://localhost:5173
 
# Admin
ADMIN_KEY=
SUPER_USER=
 
# Connection Pool (for production)
POOL_SIZE=5
MAX_OVERFLOW=10
POOL_TIMEOUT=30
POOL_RECYCLE=1800
```
 
## Development Workflows
 
### Adding a New API Endpoint
 
1. **Define Pydantic schema** in `backend/app/schemas/`
2. **Create repository function** in `backend/app/repositories/` for DB queries
3. **Create service function** in `backend/app/services/` for business logic
4. **Create endpoint** in `backend/app/api/v1/endpoints/`
5. **Register router** in `backend/app/api/v1/router.py`
6. **Update frontend API client** in `frontend/src/services/api/backendApi.ts`
7. **Create custom hook** in `frontend/src/hooks/`
8. **Use hook in component**
 
### Adding a New Chart/Visualization
 
1. **Create chart component** in `frontend/src/components/common/charts/`
2. **Create data hook** in `frontend/src/hooks/` (if new data source needed)
3. **Import and use** in stage-specific view component
4. **Style with Tailwind** following glassmorphism aesthetic patterns
 
### Database Schema Changes
 
1. **Update SQLAlchemy model** in `backend/app/models/`
2. **Update initialization** in `backend/app/db/db_init.py` (add table creation)
3. **Update repository queries** in `backend/app/repositories/`
4. **Update Pydantic schemas** if API contract changes
5. **Run backend** to auto-create tables (handled in lifespan)
 
## Testing Strategy
 
### Frontend (Playwright E2E)
- Tests located in `frontend/tests/` (or Playwright default location)
- Test authentication flows, date filters, data consistency
- Use page object model pattern
 
### Backend (Pytest)
- Tests located in `backend/app/tests/`
- Test endpoints, services, repositories separately
- Use async test fixtures for database
 
## Important Patterns & Conventions
 
### Custom Hooks Pattern
Every data-fetching operation has a dedicated hook using React Query:
```typescript
export function useBusinessUnits() {
  return useAuthenticatedQuery<BusinessUnit[]>(
    ['business-units'],
    () => backendApi.getBusinessUnits()
  );
}
```
 
### Repository Pattern
All database queries isolated in repository layer:
```python
# repositories/dim_bu.py
async def get_all_bus(db: AsyncSession) -> List[DimBU]:
    query = select(DimBU).order_by(DimBU.bu_name)
    result = await db.execute(query)
    return result.scalars().all()
```
 
### Service Layer Orchestration
Business logic and data transformation in service layer:
```python
# services/dim_bu.py
async def get_business_units(db: AsyncSession, user_id: str):
    # 1. Get authorized BUs for user
    # 2. Fetch BU data from repository
    # 3. Aggregate/transform data
    # 4. Return schema-validated response
```
 
### API Client Abstraction
Frontend API client handles auth, errors, and mock data switching:
```typescript
// services/api/client.ts handles all HTTP concerns
// services/api/backendApi.ts provides typed API methods
```
 
## Common Pitfalls
 
1. **Async/Await**: Backend is fully async - always use `await` with database operations
2. **Schema Enforcement**: PostgreSQL schema is `churn_analytics` - include in all table references
3. **Token Handling**: JWT stored in localStorage as `auth_token`, not `token`
4. **Environment Variables**: Frontend env vars must be prefixed with `VITE_`
5. **Port Conflicts**: Backend runs on 8000, frontend on 5173 by default
6. **Database Session**: Always use `async with` or dependency injection for DB sessions
7. **Mock Data Toggle**: Remember to set `VITE_USE_MOCK_DATA=false` for real API testing
 
## Project-Specific Idioms
 
- **BU**: Business Unit
- **Sub-product**: Product hierarchy level between Product and Product Item
- **Product Item**: Lowest level in product hierarchy (most granular)
- **Churn Analytics**: The PostgreSQL schema name for all tables
- **Stage Navigation**: Progressive disclosure pattern - each stage drills deeper
- **Glassmorphism**: Visual design pattern with frosted glass effects
- **Silver/Bronze/Gold Layers**: Data warehouse medallion architecture terminology
 
## Database Initialization
 
Backend automatically initializes database schema on startup via lifespan event:
- Creates PostgreSQL extensions
- Creates `churn_analytics` schema
- Creates all dimension tables, fact tables, bridge tables
- Creates materialized views
- Initialization is idempotent (won't fail if already exists)