# Debug Checklist - Support Case API Not Being Called

## Quick Fixes

### 1. Restart Frontend (MOST COMMON FIX)
```bash
# Stop the frontend (Ctrl+C)
# Then restart:
cd revenue-dashboard/frontend
npm run dev
```

**Why**: Environment variables (`.env`) are only loaded when the dev server starts!

---

### 2. Check Console Logs

Open browser console (F12) and look for:

```
[API Config] USE_MOCK_DATA: false
[API Config] API_BASE_URL: http://localhost:8000
[API Config] VITE_USE_MOCK_DATA env: false
```

**If you see**:
- `USE_MOCK_DATA: true` → Frontend not restarted after changing `.env`
- `USE_MOCK_DATA: false` ✅ → Good! API should be called

---

### 3. Check if Hook is Running

Look for these console logs:

```
[useOverallSupportMetrics] Fetching overall support metrics...
[useOverallSupportMetrics] Received data: [...]
```

**If you DON'T see these logs**:
- The hook is not being called
- The component might not be mounted
- Check if you're on the Overall Portfolio page

**If you see the logs**:
- Check what data is received
- If empty array `[]`, mock data is being returned

---

### 4. Verify .env File

Check `frontend/.env`:
```bash
VITE_USE_MOCK_DATA=false  # Must be exactly "false"
VITE_API_BASE_URL=http://localhost:8000
```

**Common mistakes**:
- ❌ `VITE_USE_MOCK_DATA=False` (capital F)
- ❌ `VITE_USE_MOCK_DATA=FALSE` (all caps)
- ✅ `VITE_USE_MOCK_DATA=false` (lowercase)

---

### 5. Check Network Tab

Open DevTools → Network tab:

**Look for**:
- Request: `POST http://localhost:8000/support_case/metric-report?level=overall`

**If you DON'T see this request**:
1. Mock data is still enabled
2. Hook is not running
3. API call is being blocked

**If you DO see this request**:
- Check status code (should be 200)
- Check response body
- Check request headers (should have Authorization)

---

## Step-by-Step Debug Process

### Step 1: Verify Backend is Running
```bash
# Test backend directly
curl http://localhost:8000/docs
```

Expected: Should return HTML (Swagger UI page)

### Step 2: Test API Endpoint Manually
```bash
# Using curl (replace TOKEN with your JWT)
curl -X POST "http://localhost:8000/support_case/metric-report?level=overall" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{}'
```

Expected:
```json
[
  {
    "total_support_tickets": 1520,
    "resolved_tickets": 79,
    "resolution_rate_percent": 5.2
  }
]
```

### Step 3: Check Frontend Environment
Open browser console:
```javascript
// Check environment variables
console.log('VITE_USE_MOCK_DATA:', import.meta.env.VITE_USE_MOCK_DATA);
console.log('VITE_API_BASE_URL:', import.meta.env.VITE_API_BASE_URL);

// Should show:
// VITE_USE_MOCK_DATA: "false"
// VITE_API_BASE_URL: "http://localhost:8000"
```

### Step 4: Check Token
```javascript
// Check if token is stored
console.log('Token:', localStorage.getItem('accessToken'));

// Should show a long JWT string like:
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 5: Manually Test API Call
```javascript
// Run this in browser console
fetch('http://localhost:8000/support_case/metric-report?level=overall', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
  },
  body: '{}'
})
.then(r => r.json())
.then(data => console.log('API Response:', data))
.catch(err => console.error('API Error:', err));
```

Expected output:
```javascript
API Response: [
  {
    total_support_tickets: 1520,
    resolved_tickets: 79,
    resolution_rate_percent: 5.2
  }
]
```

---

## Common Issues & Solutions

### Issue: "USE_MOCK_DATA: true" in console
**Solution**:
1. Stop frontend (Ctrl+C)
2. Verify `.env` has `VITE_USE_MOCK_DATA=false`
3. Restart: `npm run dev`

### Issue: No console logs at all
**Solution**:
1. Make sure you're on the Overall Portfolio page
2. Check if component is rendering
3. Check browser console for React errors

### Issue: "Using mock data for support case metrics"
**Solution**: Mock data is still enabled
```javascript
// Check this in console
import.meta.env.VITE_USE_MOCK_DATA
// Should be "false" (string)
```

### Issue: Network request shows 401 Unauthorized
**Solution**: Token is missing or expired
```javascript
// Clear and get new token
localStorage.removeItem('accessToken');
// Login again and store new token
localStorage.setItem('accessToken', 'NEW_TOKEN');
location.reload();
```

### Issue: Network request shows 404 Not Found
**Solution**: Wrong endpoint URL
- Check `VITE_API_BASE_URL` in `.env`
- Should be `http://localhost:8000` (no `/api/v1`)

### Issue: CORS error
**Solution**: Backend CORS configuration
- Check `backend/app/main.py`
- Ensure `origins = ["http://localhost:5173"]`

---

## Expected Console Output (Success)

When everything works, you should see:

```
[API Config] USE_MOCK_DATA: false
[API Config] API_BASE_URL: http://localhost:8000
[API Config] VITE_USE_MOCK_DATA env: false
[useOverallSupportMetrics] Fetching overall support metrics...
[useOverallSupportMetrics] Received data: [
  {
    total_support_tickets: 1520,
    resolved_tickets: 79,
    resolution_rate_percent: 5.2
  }
]
```

And in Network tab:
```
POST /support_case/metric-report?level=overall
Status: 200 OK
```

---

## Still Not Working?

Run this comprehensive diagnostic:

```javascript
// Paste this in browser console for full diagnostic
console.log('=== DIAGNOSTIC REPORT ===');
console.log('1. Environment:');
console.log('   VITE_USE_MOCK_DATA:', import.meta.env.VITE_USE_MOCK_DATA);
console.log('   VITE_API_BASE_URL:', import.meta.env.VITE_API_BASE_URL);
console.log('2. Token:');
console.log('   Has token:', !!localStorage.getItem('accessToken'));
console.log('   Token length:', localStorage.getItem('accessToken')?.length);
console.log('3. Current URL:', window.location.href);
console.log('4. Testing API...');
fetch('http://localhost:8000/support_case/metric-report?level=overall', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
  }
})
.then(r => {
  console.log('5. API Response Status:', r.status);
  return r.json();
})
.then(data => console.log('6. API Response Data:', data))
.catch(err => console.error('7. API Error:', err));
```

---

**END OF DEBUG CHECKLIST**
