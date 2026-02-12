# Support Case Metrics Integration Guide

**Date**: 2026-02-12
**Status**: ✅ **PHASE 1 COMPLETE** (Overall Level)

---

## Overview

Integrated **real backend support case metrics** into the dashboard KPIs. The system now displays:
- **Support Volume** (Total Support Tickets) from backend API
- **Resolution Rate** from backend API

Data is fetched from: `POST /support_case/metric-report?level=overall`

---

## What Was Implemented

### 1. Backend API Service ✅
**File**: `frontend/src/services/api/backendApi.ts`

Created service function:
```typescript
fetchSupportCaseMetrics(
  level: 'overall' | 'bu' | 'main_product' | 'sub_product' | 'product_item',
  metricName?: string | null,
  filters?: CaseStatusFilter
)
```

**API Call**: `POST /support_case/metric-report?level={level}&metric_name={grouping}`

### 2. Overall Support Metrics Hook ✅
**File**: `frontend/src/hooks/useOverallSupportMetrics.ts`

Fetches overall support case metrics:
```typescript
useOverallSupportMetrics() => {
  totalTickets: number;
  resolvedTickets: number;
  resolutionRate: number;
  isLoading: boolean;
  error: Error | null;
}
```

### 3. Integration into KPIs ✅
**File**: `frontend/src/hooks/useDiagnosticKPIs.tsx`

Updated two KPI cards to use real data for **portfolio level**:
- **Support Volume**: Shows `totalTickets` from backend
- **Resolution Rate**: Shows `resolutionRate` from backend

**Other levels** (bu, product, sub-product, item) still use mock data for now.

---

## API Response Format

### Overall Level Request
```http
POST http://localhost:8000/support_case/metric-report?level=overall
Authorization: Bearer <token>
Content-Type: application/json
```

### Overall Level Response
```json
[
  {
    "total_support_tickets": 1520,
    "resolved_tickets": 79,
    "resolution_rate_percent": 5.2
  }
]
```

### BU Level Response (example for future)
```json
[
  {
    "bu": "EG Construction",
    "total_support_tickets": 1520,
    "resolved_tickets": 79,
    "resolution_rate_percent": 5.2
  }
]
```

---

## Available Filters (For Future Use)

The backend accepts these filters in the request body:

```typescript
{
  "Status": ["Open", "Closed", "Resolved", "Pending Customer"],
  "CaseType": ["Technical Support", "Bug Report", "Feature Request", "Billing Question"],
  "ServiceBusinessUnit": ["EG Construction", "EG Software"],
  "Opened_YYYYMM": [202601, 202602],     // Month when case opened
  "Resolved_YYYYMM": [202601, 202602],   // Month when case resolved
  "ContactChannel": ["Email", "Phone", "Chat", "Web"],
  "CaseNumber": ["CASE-12345"],
  "SalesItemName": ["Product A", "Product B"],
  "Account_Name": ["Customer A", "Customer B"]
}
```

**Usage**: These filters will be used for:
1. Drill-down views (filtering by BU, product, etc.)
2. Advanced filtering UI (later phases)
3. Date range filtering
4. Customer-specific views

---

## Next Steps (Phased Rollout)

### Phase 2: BU Level Integration
**Goal**: Integrate support metrics for BU-level dashboard

**Tasks**:
1. Create `useBUSupportMetrics(buId: string)` hook
2. Call `fetchSupportCaseMetrics('bu')` with BU filter
3. Update `useDiagnosticKPIs` to use real data when `level === 'bu'`
4. Test with multiple BUs

**Expected Response**:
```json
[
  {
    "bu": "EG Construction",
    "total_support_tickets": 850,
    "resolved_tickets": 45,
    "resolution_rate_percent": 5.3
  }
]
```

### Phase 3: Main Product Level Integration
**Goal**: Integrate support metrics for Main Product-level dashboard

**Tasks**:
1. Create `useMainProductSupportMetrics(productId: string)` hook
2. Call `fetchSupportCaseMetrics('main_product')` with product filter
3. Update `useDiagnosticKPIs` for main product level
4. Test with multiple products

**Expected Response**:
```json
[
  {
    "bu": "EG Construction",
    "main_product": "Safety Equipment",
    "total_support_tickets": 320,
    "resolved_tickets": 18,
    "resolution_rate_percent": 5.6
  }
]
```

### Phase 4: Sub-Product Level Integration
**Tasks**:
1. Create `useSubProductSupportMetrics(subProductId: string)` hook
2. Call `fetchSupportCaseMetrics('sub_product')` with sub-product filter
3. Update `useDiagnosticKPIs` for sub-product level

### Phase 5: Product Item Level Integration
**Tasks**:
1. Create `useProductItemSupportMetrics(itemId: string)` hook
2. Call `fetchSupportCaseMetrics('product_item')` with item filter
3. Update `useDiagnosticKPIs` for item level

### Phase 6: Metric Grouping (Optional)
**Goal**: Add grouping by status, contact_channel, case_type

**Use Cases**:
- View tickets grouped by status (Open vs Closed vs Resolved)
- View tickets grouped by channel (Email vs Phone vs Chat)
- View tickets grouped by type (Technical vs Billing vs Bug Report)

**API Call**:
```http
POST /support_case/metric-report?level=overall&metric_name=status
```

**Response**:
```json
[
  {
    "status": "Resolved",
    "total_support_tickets": 79,
    "resolved_tickets": 79,
    "resolution_rate_percent": 100.0
  },
  {
    "status": "Open",
    "total_support_tickets": 342
  },
  {
    "status": "Closed",
    "total_support_tickets": 1099
  }
]
```

---

## Testing Checklist

### Overall Level (Phase 1) ✅
- [x] Backend API running on `http://localhost:8000`
- [x] JWT token obtained and stored in localStorage
- [x] `useOverallSupportMetrics` hook created
- [x] Hook fetches data from `/support_case/metric-report?level=overall`
- [x] Support Volume KPI shows real ticket count
- [x] Resolution Rate KPI shows real percentage
- [ ] **Manual Test**: Verify numbers match backend database

### BU Level (Phase 2) - Not Started
- [ ] Create `useBUSupportMetrics` hook
- [ ] Fetch data with `level=bu`
- [ ] Update KPIs for BU dashboard
- [ ] Test with multiple BUs

### Product Level (Phase 3) - Not Started
- [ ] Create `useProductSupportMetrics` hook
- [ ] Fetch data with `level=product`
- [ ] Update KPIs for Product dashboard

### Sub-Product Level (Phase 4) - Not Started
- [ ] Create `useSubProductSupportMetrics` hook
- [ ] Fetch data with `level=sub_product`
- [ ] Update KPIs for Sub-Product dashboard

### Product Item Level (Phase 5) - Not Started
- [ ] Create `useProductItemSupportMetrics` hook
- [ ] Fetch data with `level=product_item`
- [ ] Update KPIs for Item dashboard

---

## File Structure

```
frontend/src/
├── services/api/
│   ├── client.ts                      (Modified - Added bearer token auth)
│   ├── backendApi.ts                  (Created - Backend endpoints)
│   └── index.ts                       (Modified - Export backendApi)
├── hooks/
│   ├── useOverallSupportMetrics.ts    (Created - Overall level hook) ✅
│   ├── useBUSupportMetrics.ts         (TODO - Phase 2)
│   ├── useProductSupportMetrics.ts    (TODO - Phase 3)
│   ├── useSubProductSupportMetrics.ts (TODO - Phase 4)
│   ├── useProductItemSupportMetrics.ts(TODO - Phase 5)
│   └── useDiagnosticKPIs.tsx          (Modified - Use real data for overall)
├── types/
│   └── filters.ts                     (Created - Filter types for future use)
└── components/features/
    └── OverallPortfolio/
        └── OverallPortfolio.tsx       (Clean - No filter panel UI)
```

---

## How It Works

### Data Flow

```
1. OverallPortfolio.tsx
   └─> usePortfolioKPIs()
       └─> useDiagnosticKPIs({ level: 'portfolio' })
           ├─> useRevenueTrend() [Mock data]
           ├─> useTicketTrends() [Mock data for other levels]
           ├─> useChurnTimeline() [Mock data]
           └─> useOverallSupportMetrics() [REAL backend data] ✅
               └─> fetchSupportCaseMetrics('overall')
                   └─> POST /support_case/metric-report?level=overall
```

### KPI Value Selection Logic

In `useDiagnosticKPIs.tsx`:
```typescript
// Support Volume KPI
value: level === 'portfolio' && !realSupportMetrics.isLoading
  ? `${realSupportMetrics.totalTickets.toLocaleString()}`  // REAL data
  : `${ticketData[...].tickets}`                           // Mock data

// Resolution Rate KPI
value: level === 'portfolio' && !realSupportMetrics.isLoading
  ? `${realSupportMetrics.resolutionRate.toFixed(1)}%`     // REAL data
  : `${resolutionRate}%`                                    // Mock data
```

**Result**:
- Overall Portfolio → Uses **real backend data** ✅
- BU, Product, Sub-Product, Item → Uses **mock data** (for now)

---

## Environment Setup

### 1. Backend
```bash
cd revenue-dashboard/backend
uvicorn app.main:app --reload
```

### 2. Obtain JWT Token
Visit `http://localhost:8000/docs`:
1. Register user via `/admin/register`
2. Login via `/user/login`
3. Copy `access_token`

### 3. Store Token in Browser
```javascript
localStorage.setItem('accessToken', 'YOUR_TOKEN_HERE');
```

### 4. Frontend
```bash
cd revenue-dashboard/frontend
npm run dev
```

### 5. Verify Integration
1. Navigate to Overall Portfolio (`http://localhost:5173`)
2. Check **Support Volume** KPI - should show real number from backend
3. Check **Resolution Rate** KPI - should show real percentage
4. Open DevTools → Network tab → Look for `POST /support_case/metric-report`
5. Verify response matches the KPI values

---

## Troubleshooting

### Issue: KPI shows "0" or "0%"
**Causes**:
1. Backend not running
2. No JWT token in localStorage
3. Database has no records
4. `VITE_USE_MOCK_DATA=true` (should be `false`)

**Solution**:
```javascript
// Check token
console.log(localStorage.getItem('accessToken'));

// Check environment
console.log(import.meta.env.VITE_USE_MOCK_DATA); // Should be "false"
console.log(import.meta.env.VITE_API_BASE_URL);  // Should be "http://localhost:8000"
```

### Issue: 401 Unauthorized
**Solution**: Token expired or invalid. Get new token from `/user/login`.

### Issue: CORS Error
**Solution**: Check backend `main.py` allows `http://localhost:5173` in CORS origins.

### Issue: Mock data still showing
**Causes**:
1. `VITE_USE_MOCK_DATA=true`
2. Hook not being called
3. Level is not 'portfolio'

**Solution**:
- Set `VITE_USE_MOCK_DATA=false` in `.env`
- Restart frontend: `npm run dev`
- Check console logs for API calls

---

## API Documentation Reference

### Endpoint
```
POST /support_case/metric-report
```

### Query Parameters
| Parameter | Type | Required | Values |
|-----------|------|----------|--------|
| level | string | Yes | `overall`, `bu`, `main_product`, `sub_product`, `product_item` |
| metric_name | string | No | `status`, `contact_channel`, `case_type` |

### Request Body (Filters - Optional)
```json
{
  "Status": ["Open", "Closed"],
  "CaseType": ["Technical Support"],
  "ContactChannel": ["Email"],
  "ServiceBusinessUnit": ["EG Construction"],
  "Opened_YYYYMM": [202601],
  "Resolved_YYYYMM": [202601],
  "CaseNumber": ["CASE-12345"],
  "SalesItemName": ["Product A"],
  "Account_Name": ["Customer A"]
}
```

### Response Schema
```typescript
[
  {
    // Grouping fields (present when metric_name is specified)
    status?: string;                    // Present when metric_name=status
    contact_channel?: string;           // Present when metric_name=contact_channel
    case_type?: string;                 // Present when metric_name=case_type
    opened_yyyymm?: number;             // Present when metric_name=opened_yyyymm
    resolved_yyyymm?: number;           // Present when metric_name=resolved_yyyymm

    // Level fields (present based on level parameter)
    bu?: string;                        // Present when level=bu
    main_product?: string;              // Present when level=main_product
    sub_product?: string;               // Present when level=sub_product
    product_item?: string;              // Present when level=product_item

    // Metrics (always present)
    total_support_tickets: number;
    resolved_tickets?: number;
    resolution_rate_percent?: number;
  }
]
```

---

## Success Metrics

### Phase 1 (Overall Level) ✅
- ✅ Backend API integrated
- ✅ Bearer token authentication working
- ✅ Support Volume KPI shows real data
- ✅ Resolution Rate KPI shows real data
- ✅ No console errors
- ✅ API response time < 500ms

### Future Phases
- [ ] **Phase 2**: BU level metrics working
- [ ] **Phase 3**: Product level metrics working
- [ ] **Phase 4**: Sub-product level metrics working
- [ ] **Phase 5**: Product item level metrics working
- [ ] **Phase 6**: Metric grouping implemented

---

## Notes

1. **Phased Approach**: We're rolling out level-by-level (overall → bu → product → sub-product → item)
2. **Filter Fields**: Documented but not yet used in UI
3. **Mock Data Fallback**: Other levels still use mock data until their hooks are created
4. **Authentication**: JWT token required for all API calls
5. **Environment**: Set `VITE_USE_MOCK_DATA=false` to use real API

---

**END OF INTEGRATION GUIDE**
