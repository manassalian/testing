# Architecture Explained - Current State

## Your Questions Answered

### 1. ❓ "Why do we only have BU and customers? Where are main-sub and item level products?"

**Answer**: They're ALL there! But the hierarchy was hidden in the API response format. Let me show you:

---

## Product Hierarchy - 3 Levels

### ✅ In Database/Dimensions (ALL levels exist)

```typescript
// dimensions.ts - DIM_PRODUCT
[
  {
    Product_Key: 2000,
    SalesItemNumber: 'CS1000',
    Main_Product: 'EG Construction',           // ← Level 1 (Business Unit Product)
    Sub_Product: 'Construction Site',          // ← Level 2 (Category/Module)
    Product_Name: 'EG Construction Site'       // ← Level 3 (Item/Feature)
  },
  {
    Product_Key: 2001,
    SalesItemNumber: 'EM1001',
    Main_Product: 'EG Energy',                 // ← Level 1
    Sub_Product: 'Energy Management',          // ← Level 2
    Product_Name: 'EG Mestro'                  // ← Level 3
  },
  {
    Product_Key: 2007,
    SalesItemNumber: 'CW1007',
    Main_Product: 'EG Healthcare',             // ← Level 1
    Sub_Product: 'Practice Management',        // ← Level 2
    Product_Name: 'CheckWare'                  // ← Level 3
  }
  // ... 24 more products
]
```

### ✅ Now Fixed in API Response

```typescript
// transformers.ts - Product interface (UPDATED)
export interface Product {
  id: string;                    // "product-2007"
  name: string;                  // "CheckWare" (Level 3)
  mainProduct: string;           // "EG Healthcare" (Level 1) ← NOW EXPOSED
  subProduct: string;            // "Practice Management" (Level 2) ← NOW EXPOSED
  salesItemNumber: string;       // "CW1007" ← NOW EXPOSED
  businessUnitId: string;        // "bu-healthcare"
  revenue: number;
  customerCount: number;
  churnRate: number;
  adoptionRate: number;
}
```

### Visual Hierarchy

```
Business Unit (Level 0)
└─ EG Healthcare
   │
   ├─ Main Product (Level 1): "EG Healthcare"
   │  │
   │  ├─ Sub Product (Level 2): "Practice Management"
   │  │  ├─ Product Item (Level 3): "CheckWare"
   │  │  ├─ Product Item (Level 3): "ClinicCare Web"
   │  │  └─ Product Item (Level 3): "EG WinPLC"
   │  │
   │  ├─ Sub Product (Level 2): "Clinical Systems"
   │  │  ├─ Product Item (Level 3): "EG Clinea"
   │  │  └─ Product Item (Level 3): "SystemX"
   │  │
   │  └─ Sub Product (Level 2): "Dental"
   │     ├─ Product Item (Level 3): "EG Dental"
   │     └─ Product Item (Level 3): "EG Dental - Legacy"
```

**So you DO have all 3 levels - I just exposed them properly now!**

---

## 2. ❓ "Why are mocks in both frontend AND backend?"

Great question! Here's the reasoning:

### Current Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      FRONTEND                            │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Component → Hook → Service → API Client        │   │
│  │      ↓         ↓        ↓           ↓            │   │
│  │    Stage0  useDashboard dashboardApi client     │   │
│  └────────────────────────────┬────────────────────┘   │
│                                │                         │
│         If VITE_USE_MOCK_DATA=true:                     │
│         ┌──────────────────────▼──────────────────┐    │
│         │  MOCKS (frontend/src/mocks/data/)       │    │
│         │  - dimensions.ts                         │    │
│         │  - facts.ts                              │    │
│         │  - transformers.ts                       │    │
│         └──────────────────────────────────────────┘    │
│                                │                         │
└────────────────────────────────┼─────────────────────────┘
                                 │
                  If VITE_USE_MOCK_DATA=false:
                                 │
                                 ▼ HTTP Request
┌─────────────────────────────────────────────────────────┐
│                      BACKEND                             │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Route → Controller → Service                    │   │
│  │    ↓         ↓            ↓                       │   │
│  │  /api    dashboardCtrl  dashboardSvc             │   │
│  └────────────────────────────┬────────────────────┘   │
│                                │                         │
│         If no database connected:                       │
│         ┌──────────────────────▼──────────────────┐    │
│         │  MOCKS (backend/src/mocks/data/)        │    │
│         │  - dimensions.ts (copied)                │    │
│         │  - facts.ts (copied)                     │    │
│         │  - transformers.ts (copied)              │    │
│         └──────────────────────────────────────────┘    │
│                                                          │
│         If database connected (future):                 │
│         ┌──────────────────────────────────────────┐   │
│         │  DATABASE                                 │   │
│         │  - Dim_Customer                           │   │
│         │  - Dim_Product                            │   │
│         │  - Fact_Subscription_Revenue              │   │
│         └──────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Why Duplicate Mocks?

#### Option A: Frontend mocks ONLY (what you have now)
```
✅ Frontend works standalone (demo mode)
✅ No backend needed for UI development
✅ Fast development iteration
❌ Backend can't be tested independently
❌ Backend API returns different data format until DB connected
```

#### Option B: Backend mocks ONLY (not ideal)
```
❌ Frontend always needs backend running
❌ Slower development (need both services)
✅ Backend can be tested independently
✅ Same data in dev and prod modes
```

#### Option C: Both have mocks (CURRENT APPROACH)
```
✅ Frontend works standalone (demo mode)
✅ Backend works standalone (can test API)
✅ Both return same data format
✅ Easy to verify consistency
⚠️ Files duplicated (but identical)
```

### In Practice

**Development Workflow**:

```bash
# Scenario 1: Frontend developer (UI only)
cd frontend
npm run dev
# ✅ Works immediately, uses frontend/src/mocks/

# Scenario 2: Backend developer (API only)
cd backend
npm run dev
# ✅ Works immediately, uses backend/src/mocks/

# Scenario 3: Full-stack testing
# Terminal 1:
cd backend && npm run dev

# Terminal 2:
cd frontend
# Edit .env: VITE_USE_MOCK_DATA=false
npm run dev
# ✅ Frontend calls backend, backend returns same data
```

**Should we keep both?**

**YES**, for now because:
1. Frontend devs can work without backend
2. Backend devs can test API independently
3. When backend connects to database, just replace transformers with SQL queries
4. Files are auto-synced (we copy them)

**Alternative (future)**: Create a shared npm package:
```bash
# Create shared package
npm init -y --scope=@revenue-dashboard --name=mock-data

# Frontend imports
import { getBusinessUnits } from '@revenue-dashboard/mock-data';

# Backend imports (same package)
import { getBusinessUnits } from '@revenue-dashboard/mock-data';
```

---

## 3. ❓ "What does the backend folder do right now?"

### Current State: Backend is a **Mock API Server**

```typescript
// What backend does NOW:
backend/
├── src/
│   ├── server.ts              // Express app (port 3000)
│   ├── routes/
│   │   └── dashboard.ts       // 8 API endpoints defined
│   ├── controllers/
│   │   └── dashboardController.ts  // Request handlers
│   ├── services/
│   │   └── dashboardService.ts     // Business logic
│   └── mocks/
│       └── data/
│           ├── dimensions.ts       // Dimension tables
│           ├── facts.ts            // Fact tables
│           └── transformers.ts     // Converts to API format
```

### What Each File Does

#### 1. `server.ts` - HTTP Server
```typescript
// Starts Express server on port 3000
// Handles CORS for frontend
// Routes all /api/* requests to dashboard routes

app.use('/api', routes);
app.listen(3000);
```

#### 2. `routes/dashboard.ts` - API Endpoints
```typescript
// Defines 8 endpoints:
GET /api/health                            // Server health check
GET /api/business-units                    // All BUs
GET /api/business-units/:buId              // Single BU
GET /api/business-units/:buId/products     // Products in BU
GET /api/products/:productId/customers     // Customers for product
GET /api/customers/:customerId             // Single customer
GET /api/metrics?buId=:buId                // Dashboard metrics
GET /api/search?q=:query                   // Search all entities
```

#### 3. `controllers/dashboardController.ts` - Request Handlers
```typescript
// Receives HTTP requests
// Calls service layer
// Returns JSON responses

export async function getBusinessUnits(req, res) {
  try {
    const data = await dashboardService.getBusinessUnits();
    res.json(data);  // ← Returns JSON
  } catch (error) {
    res.status(500).json({ error: 'Failed' });
  }
}
```

#### 4. `services/dashboardService.ts` - Business Logic
```typescript
// THIS IS WHERE MOCK DATA LIVES

export async function getBusinessUnits() {
  // TODO: Replace with database query
  // const result = await db.query('SELECT * FROM ...');

  // For now, use transformers (mock data)
  return getBusinessUnitsFromTransformer();
}
```

#### 5. `mocks/data/transformers.ts` - Mock Data Layer
```typescript
// Same as frontend version
// Converts star schema → API format

export function getBusinessUnits() {
  // Read from dimensions + facts
  // Aggregate revenue
  // Calculate metrics
  // Return BusinessUnit[]
}
```

### Backend Flow Diagram

```
HTTP Request: GET /api/business-units
        ↓
server.ts (Express app)
        ↓
routes/dashboard.ts (route handler)
        ↓
controllers/dashboardController.ts (getBusinessUnits)
        ↓
services/dashboardService.ts (business logic)
        ↓
mocks/data/transformers.ts (data layer)
        ↓
mocks/data/dimensions.ts + facts.ts (raw data)
        ↓
HTTP Response: JSON array of BusinessUnit[]
```

### What Backend Does NOT Do (Yet)

❌ **No database connection** - Uses mock data
❌ **No authentication** - Anyone can call API
❌ **No rate limiting** - Can be spammed
❌ **No caching** - Recalculates on every request
❌ **No logging** - Can't track errors
❌ **No tests** - No unit/integration tests

### When to Use Backend

| Scenario | Use Backend? | Why |
|----------|--------------|-----|
| **UI development** | ❌ No | Frontend mocks are faster |
| **Component testing** | ❌ No | Frontend mocks are sufficient |
| **API contract testing** | ✅ Yes | Need to verify endpoints |
| **Full integration testing** | ✅ Yes | Test real HTTP calls |
| **Database integration** | ✅ Yes | Only backend connects to DB |
| **Production** | ✅ Yes | Frontend is static, backend serves data |

---

## Complete Data Flow

### Development Mode (Mock Data)

```
┌─────────────┐
│   Browser   │
│  localhost  │
│    :5173    │
└──────┬──────┘
       │
       │ React Component needs data
       ↓
┌─────────────────────────────────┐
│   useDashboardData() hook       │  (frontend/src/hooks/)
└──────┬──────────────────────────┘
       │ Calls API service
       ↓
┌─────────────────────────────────┐
│   fetchBusinessUnits()          │  (frontend/src/services/api/)
└──────┬──────────────────────────┘
       │
       │ if (VITE_USE_MOCK_DATA === true)  ← Default
       ↓
┌─────────────────────────────────┐
│   getBusinessUnits()            │  (frontend/src/mocks/data/transformers.ts)
│   ↓                             │
│   Read DIM_PRODUCT              │  (frontend/src/mocks/data/dimensions.ts)
│   Read FACT_SUBSCRIPTION_REV    │  (frontend/src/mocks/data/facts.ts)
│   ↓                             │
│   Aggregate by BU               │
│   Calculate metrics             │
│   ↓                             │
│   Return BusinessUnit[]         │
└──────┬──────────────────────────┘
       │
       │ Returns data instantly (no HTTP)
       ↓
┌─────────────────────────────────┐
│   Component renders             │
│   <Stage0 data={businessUnits}/>│
└─────────────────────────────────┘
```

### Production Mode (Real API)

```
┌─────────────┐
│   Browser   │
│  your-app   │
│    .com     │
└──────┬──────┘
       │
       │ React Component needs data
       ↓
┌─────────────────────────────────┐
│   useDashboardData() hook       │
└──────┬──────────────────────────┘
       │
       ↓
┌─────────────────────────────────┐
│   fetchBusinessUnits()          │
└──────┬──────────────────────────┘
       │
       │ if (VITE_USE_MOCK_DATA === false)
       ↓
       │ HTTP GET /api/business-units
       ↓
┌───────────────────────────────────────────────┐
│              BACKEND API                       │
│  ┌─────────────────────────────────────────┐ │
│  │  server.ts → routes → controller        │ │
│  └──────────┬──────────────────────────────┘ │
│             ↓                                  │
│  ┌─────────────────────────────────────────┐ │
│  │  dashboardService.getBusinessUnits()    │ │
│  └──────────┬──────────────────────────────┘ │
│             ↓                                  │
│       ┌──────────┐                            │
│       │ Database │                            │
│       │  or      │                            │
│       │  Mocks   │                            │
│       └────┬─────┘                            │
│            ↓                                   │
│  ┌─────────────────────────────────────────┐ │
│  │  Return JSON: BusinessUnit[]            │ │
│  └──────────┬──────────────────────────────┘ │
└─────────────┼──────────────────────────────────┘
              │ HTTP 200 OK
              ↓
┌─────────────────────────────────┐
│   Component renders             │
└─────────────────────────────────┘
```

---

## Summary

### What You Have Now

| Component | Status | Purpose |
|-----------|--------|---------|
| **Frontend** | ✅ Complete | UI + Mock data fallback |
| **Backend** | 🔶 Mock API | HTTP server returning mock data |
| **Database** | ❌ Not connected | Future: Replace mocks with SQL |
| **Product Hierarchy** | ✅ Fixed | Now exposes all 3 levels |

### Product Hierarchy Status

```
✅ Level 0: Business Unit (4 total)
   └─ EG Construction, EG Energy, EG Healthcare, Facility Management

✅ Level 1: Main Product (4 total, same as BU)
   └─ "EG Healthcare", "EG Energy", etc.

✅ Level 2: Sub Product (~10 categories)
   └─ "Practice Management", "Clinical Systems", "Dental", etc.

✅ Level 3: Product Item (27 total)
   └─ "CheckWare", "EG Clinea", "EG Dental", etc.

NOW EXPOSED IN API:
{
  name: "CheckWare",           // Level 3
  subProduct: "Practice Mgmt", // Level 2
  mainProduct: "EG Healthcare" // Level 1
}
```

### Backend Purpose

**NOW**: Mock API for testing frontend with real HTTP calls
**FUTURE**: Real API connected to database

**When to start backend**:
- Testing API contracts
- Developing backend features
- Preparing for database integration
- Production deployment

**When NOT to start backend**:
- Just developing UI components
- Working on styles/layout
- Testing with consistent mock data

---

## Next Steps

1. ✅ **DONE**: Exposed full product hierarchy (all 3 levels)
2. ✅ **DONE**: Mocks in both frontend and backend (for independent dev)
3. 🔜 **TODO**: Update components to use mainProduct/subProduct fields
4. 🔜 **TODO**: Connect backend to real database
5. 🔜 **TODO**: Remove backend mocks once DB connected

**Your data layer is now complete with full product hierarchy exposed!** 🎉
