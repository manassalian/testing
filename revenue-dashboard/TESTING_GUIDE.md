# Support Case Integration - Testing Guide

**Date**: 2026-02-12
**Status**: Ready for Testing

---

## Quick Start

### 1. Start Backend
```bash
cd revenue-dashboard/backend
uvicorn app.main:app --reload
```

**Verify**: Backend should start on `http://localhost:8000`

### 2. Get JWT Token

**Option A: Using Swagger UI**
1. Open `http://localhost:8000/docs`
2. Find `/admin/register` endpoint
3. Click "Try it out"
4. Use super user token from backend `.env` file
5. Register a test user:
   ```json
   {
     "email": "test@example.com",
     "password": "test123",
     "role": "admin"
   }
   ```
6. Find `/user/login` endpoint
7. Click "Try it out"
8. Login:
   ```json
   {
     "username": "test@example.com",
     "secret_key": "test123"
   }
   ```
9. Copy the `access_token` from response

**Option B: Using curl**
```bash
# Login (assuming user already registered)
curl -X POST "http://localhost:8000/user/login" \
  -H "Content-Type: application/json" \
  -d '{"username":"test@example.com","secret_key":"test123"}'
```

### 3. Store Token in Browser
```javascript
// Open browser console (F12)
localStorage.setItem('accessToken', 'YOUR_ACCESS_TOKEN_HERE');

// Verify it's stored
console.log(localStorage.getItem('accessToken'));
```

### 4. Start Frontend
```bash
cd revenue-dashboard/frontend
npm run dev
```

**Verify**: Frontend should start on `http://localhost:5173`

---

## Test API Directly (Using Swagger)

### Test 1: Overall Level - No Grouping
1. Go to `http://localhost:8000/docs`
2. Find `POST /support_case/metric-report`
3. Click "Try it out"
4. Set parameters:
   - `level`: `overall`
   - `metric_name`: (leave empty)
5. Click "Execute"

**Expected Response**:
```json
[
  {
    "total_support_tickets": 1520,
    "resolved_tickets": 79,
    "resolution_rate_percent": 5.2
  }
]
```

### Test 2: Overall Level - Grouped by Status
1. Same endpoint
2. Set parameters:
   - `level`: `overall`
   - `metric_name`: `status`
3. Click "Execute"

**Expected Response**:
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

### Test 3: BU Level
1. Set parameters:
   - `level`: `bu`
   - `metric_name`: (leave empty)
2. Click "Execute"

**Expected Response**:
```json
[
  {
    "bu": "EG Construction",
    "total_support_tickets": 850,
    "resolved_tickets": 45,
    "resolution_rate_percent": 5.3
  },
  {
    "bu": "EG Software",
    "total_support_tickets": 670,
    "resolved_tickets": 34,
    "resolution_rate_percent": 5.1
  }
]
```

### Test 4: Main Product Level
1. Set parameters:
   - `level`: `main_product`
   - `metric_name`: (leave empty)
2. Click "Execute"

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

---

## Test Frontend Integration

### Test 1: Overall Portfolio KPIs

1. Open `http://localhost:5173`
2. Navigate to **Overall Portfolio** page
3. Look at the KPI cards at the top

**Expected**:
- **Support Volume** KPI should show: `1,520` (or actual number from backend)
- **Resolution Rate** KPI should show: `5.2%` (or actual percentage from backend)

### Test 2: Verify API Call in Network Tab

1. Open DevTools (F12)
2. Go to **Network** tab
3. Refresh the page
4. Filter for `metric-report`

**Expected**:
- Should see: `POST http://localhost:8000/support_case/metric-report?level=overall`
- Status: `200 OK`
- Response body should match backend response

### Test 3: Verify Authorization Header

1. In Network tab, click on the `metric-report` request
2. Go to **Headers** tab
3. Scroll to **Request Headers**

**Expected**:
- Should see: `Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
- The token should match what you stored in localStorage

### Test 4: Check Console for Errors

1. Open DevTools Console tab
2. Refresh the page

**Expected**:
- No red error messages
- No CORS errors
- No 401 Unauthorized errors
- No 404 Not Found errors

---

## Troubleshooting

### Issue: KPI shows "0" or "0%"

**Possible Causes**:
1. Backend not running
2. No data in database
3. Token not stored or expired
4. Wrong API base URL

**Solution**:
```javascript
// Check token
console.log(localStorage.getItem('accessToken'));

// Check environment variables
console.log(import.meta.env.VITE_API_BASE_URL);  // Should be "http://localhost:8000"
console.log(import.meta.env.VITE_USE_MOCK_DATA); // Should be "false"

// Test API manually
fetch('http://localhost:8000/support_case/metric-report?level=overall', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
  }
})
.then(r => r.json())
.then(data => console.log('API Response:', data));
```

### Issue: 401 Unauthorized

**Solution**: Token is missing or expired
```javascript
// Clear old token
localStorage.removeItem('accessToken');

// Get new token from /user/login
// Store new token
localStorage.setItem('accessToken', 'NEW_TOKEN_HERE');

// Refresh page
location.reload();
```

### Issue: CORS Error

**Solution**: Check backend CORS settings in `backend/app/main.py`:
```python
origins = ["http://localhost:5173"]  # Should include frontend URL
```

### Issue: 404 Not Found

**Possible Causes**:
1. Backend not running
2. Wrong base URL
3. Wrong endpoint path

**Solution**:
```javascript
// Check API base URL
console.log(import.meta.env.VITE_API_BASE_URL);

// Should be: "http://localhost:8000"
// NOT: "http://localhost:3000" or "http://localhost:8000/api/v1"
```

### Issue: Network Request Fails

**Solution**: Check if backend is running
```bash
# Test backend directly
curl http://localhost:8000/docs

# Should return HTML of Swagger UI
```

---

## Expected Data Flow

```
1. User opens Overall Portfolio page
   ↓
2. usePortfolioKPIs() hook is called
   ↓
3. useDiagnosticKPIs({ level: 'portfolio' }) is called
   ↓
4. useOverallSupportMetrics() hook is called
   ↓
5. fetchSupportCaseMetrics('overall') is called
   ↓
6. POST http://localhost:8000/support_case/metric-report?level=overall
   ↓
7. Backend returns: [{ total_support_tickets: 1520, resolved_tickets: 79, resolution_rate_percent: 5.2 }]
   ↓
8. Hook processes response
   ↓
9. useDiagnosticKPIs uses real data for portfolio level
   ↓
10. KPI cards display:
    - Support Volume: "1,520"
    - Resolution Rate: "5.2%"
```

---

## Validation Checklist

### Backend ✅
- [ ] Backend runs on `http://localhost:8000`
- [ ] Swagger UI accessible at `http://localhost:8000/docs`
- [ ] `/support_case/metric-report` endpoint exists
- [ ] Endpoint accepts `level` query parameter
- [ ] Endpoint returns correct response format
- [ ] Database has support case data

### Authentication ✅
- [ ] User can register via `/admin/register`
- [ ] User can login via `/user/login`
- [ ] Login returns `access_token`
- [ ] Token is stored in `localStorage`
- [ ] API requests include `Authorization: Bearer <token>` header

### Frontend ✅
- [ ] Frontend runs on `http://localhost:5173`
- [ ] Overall Portfolio page loads
- [ ] useOverallSupportMetrics hook exists
- [ ] Hook fetches data from backend
- [ ] Support Volume KPI shows real data
- [ ] Resolution Rate KPI shows real data
- [ ] No console errors
- [ ] No CORS errors
- [ ] No 404 errors
- [ ] No 401 errors

---

## Next Steps

Once all tests pass:
1. ✅ **Phase 1 Complete**: Overall level integration working
2. **Phase 2**: Implement BU level integration
3. **Phase 3**: Implement Main Product level integration
4. **Phase 4**: Implement Sub-Product level integration
5. **Phase 5**: Implement Product Item level integration

---

**END OF TESTING GUIDE**
