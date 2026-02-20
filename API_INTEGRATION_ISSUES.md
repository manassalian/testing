# API Integration Issues - Phase 3

**Date:** 2026-02-20
**Status:** 🔴 Critical Issues Identified

---

## 🚨 Issue 1: Monthly Tickets API - 422 Unprocessable Entity

### Problem
**Endpoint:** `POST /support_case/metric-report?level=division&metric_name=opened_yyyymm`
**Status Code:** 422 Unprocessable Entity
**Error:** Input validation failure

### Root Cause
The `useMonthlyTicketVolume` hook calls `fetchSupportCaseMetrics` with 4 parameters:
```typescript
const apiData = await fetchSupportCaseMetrics(
  level,              // param 1: 'opened_yyyymm'
  'opened_yyyymm',    // param 2: metric_name
  ['status'],         // param 3: ❌ EXTRA - causes 422 error
  monthlyFilters      // param 4: filters
);
```

But the backend API doesn't accept an `extra_dimensions` parameter:
```python
# Backend only accepts: level, metric_name, filters
async def get_metric_report(
    level: str = Query(...),
    metric_name: Optional[str] = Query(None),
    filters: Optional[CaseStatusFilter] = Body(None),
    ...
):
```

### Solution
**Option A: Remove extra_dimensions from hook (Recommended)**
- `useMonthlyTicketVolume` should call with 3 parameters only:
  ```typescript
  const apiData = await fetchSupportCaseMetrics(
    level,
    'opened_yyyymm',
    monthlyFilters
  );
  ```
- The API already returns status breakdown implicitly

**Option B: Update backend API (Alternative)**
- Add `extra_dimensions` query parameter support to support_case endpoint
- Requires backend changes

---

## 📊 Issue 2: Monthly Revenue - Single Month Instead of Time Series

### Problem
**Request:**
```bash
POST /subscription_revenue/metrics?level=division&extra_dimensions=month&extra_metrics=total_revenue
Body: { "date_key": [202501, 202503], "division_name": [...] }
```

**Response:** Only 202501 (single month)
```json
[{
  "division_name": "...",
  "date_key": 202501,      // ❌ Single month, not broken down
  "total_revenue": 24789910.87,
  ...
}]
```

**Expected Response:** Multiple entries, one per month (202501, 202502, 202503) or aggregated with month dimension

### Root Cause
Two possibilities:

1. **Backend not respecting extra_dimensions=month**
   - The API accepts extra_dimensions parameter (line 15 in endpoint)
   - But repository might not be processing it correctly
   - Need to check: `SubscriptionRevenueRepository.get_metrics()`

2. **No data for months 202502-202503**
   - Only 202501 has revenue data
   - Response correctly shows only available data

### Investigation Steps
1. ✅ Check backend repository implementation
2. ⏳ Verify data exists for 202502-202503
3. ⏳ Test with `extra_dimensions=country` to see if dimensions work at all
4. ⏳ Check if `month` dimension is correctly parsed

### Solution Path
1. Verify backend is aggregating by month correctly
2. If data exists, ensure `extra_dimensions=month` creates separate rows per month
3. Update frontend hooks to handle both:
   - Single aggregated row per level (current behavior)
   - Multiple rows with month breakdown (desired behavior)

---

## 🔧 Frontend Fixes Required

### Fix 1: useMonthlyTicketVolume Hook
**File:** `/hooks/support/useMonthlyTicketVolume.ts`
**Change:** Remove extra_dimensions parameter from API call

```typescript
// BEFORE (causes 422 error)
const apiData = await fetchSupportCaseMetrics(
  level,
  'opened_yyyymm',
  ['status'],          // ❌ REMOVE THIS
  monthlyFilters
);

// AFTER (correct)
const apiData = await fetchSupportCaseMetrics(
  level,
  'opened_yyyymm',
  monthlyFilters
);
```

### Fix 2: fetchSupportCaseMetrics Function
**File:** `/services/support.ts`
**Status:** Current signature is correct (3 params only)
**Action:** No change needed - hook call will match signature

---

## 📋 Backend Investigation Checklist

### Monthly Revenue (subscription_revenue endpoint)
- [ ] Verify `extra_dimensions` parameter reaches repository
- [ ] Check if `month` is in supported dimensions list
- [ ] Verify grouping logic handles month dimension
- [ ] Test with sample division data spanning multiple months
- [ ] Confirm response includes separate rows per month when dimension specified

### Monthly Tickets (support_case endpoint)
- [ ] Confirm API doesn't accept `extra_dimensions` parameter
- [ ] Verify status breakdown is included by default with `metric_name=opened_yyyymm`
- [ ] Confirm monthly aggregation works without extra parameters
- [ ] Test with real division data

---

## ✅ Testing Commands

### Test Monthly Revenue with Month Dimension
```bash
curl -X POST \
  'http://localhost:8000/subscription_revenue/metrics?level=division&extra_dimensions=month' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer <TOKEN>' \
  -d '{
    "date_key": [202501, 202503],
    "division_name": ["Construction, Property & Infrastructure"]
  }'
```

### Test Monthly Revenue with Country Dimension
```bash
curl -X POST \
  'http://localhost:8000/subscription_revenue/metrics?level=division&extra_dimensions=country' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer <TOKEN>' \
  -d '{
    "date_key": [202501, 202503],
    "division_name": ["Construction, Property & Infrastructure"]
  }'
```

### Test Monthly Tickets (Correct - No extra_dimensions)
```bash
curl -X POST \
  'http://localhost:8000/support_case/metric-report?level=division&metric_name=opened_yyyymm' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer <TOKEN>' \
  -d '{
    "Division": ["Construction, Property & Infrastructure"],
    "Opened_YYYYMM": [202501, 202512]
  }'
```

---

## 🎯 Priority Actions

### Immediate (Frontend)
1. **Fix useMonthlyTicketVolume** - Remove extra_dimensions parameter
2. **Test with corrected hook** - Verify 422 error is resolved
3. **Update useBacklogTrend** - Ensure it doesn't pass extra params

### Follow-up (Backend Investigation)
1. Investigate monthly revenue time series aggregation
2. Verify division-level aggregation works correctly
3. Test with data spanning multiple months

---

## 📝 Related Files

**Frontend Hooks:**
- `/hooks/support/useMonthlyTicketVolume.ts` - ❌ Needs fix
- `/hooks/support/useBacklogTrend.ts` - ✅ Already correct (no extra_dimensions)
- `/services/support.ts` - ✅ Signature correct

**Backend:**
- `/api/v1/endpoints/subscription_revenue.py` - Accept extra_dimensions but may not process correctly
- `/api/v1/endpoints/support_case.py` - ✅ Correct (no extra_dimensions support)
- `/repositories/subscription_revenue.py` - ⏳ Need to check implementation
- `/repositories/support_case.py` - ✅ Likely correct

---

## Status Summary

| Component | Status | Issue | Action |
|-----------|--------|-------|--------|
| useMonthlyTicketVolume | 🔴 Broken | 422 error | Fix call signature |
| useBacklogTrend | ✅ Ready | None | No action |
| useChannelUsage | ✅ Ready | None | No action |
| useCaseStatusBreakdown | ✅ Ready | None | No action |
| fetchSupportCaseMetrics | ✅ Correct | None | No action |
| Monthly Revenue API | 🟡 Uncertain | May not handle month dimension | Backend test |
| Monthly Tickets API | 🟡 Working (with fix) | 422 due to extra param | Frontend fix |

