# Stage 0 Division Dashboard - Testing Guide

**Created:** 2026-02-20
**Last Updated:** 2026-02-20
**For Testing:** All three critical components

---

## Quick Start Testing

### Prerequisites
```bash
# In revenue-dashboard/frontend directory
npm install
npm run dev  # Runs on http://localhost:5173

# In revenue-dashboard/backend directory
# Make sure backend is running on http://localhost:8000
```

### Open DevTools
Press `F12` → Console tab → Keep it visible while testing

---

## Test Suite 1: Monthly Revenue Chart ⭐

**Time:** 2-3 minutes
**Difficulty:** Easy
**Status:** ✅ FIXED - Ready to test

### Setup
1. Navigate to Division Dashboard
2. Select any division (e.g., "Construction, Property & Infrastructure")
3. Click "Revenue Metrics" tab

### Expected Behavior
```
BEFORE:
- Monthly Revenue section shows spinning ChartLoader
- No actual chart visible
- TODO comment in console

AFTER:
- Line chart appears with two lines
- Blue line = Total Revenue
- Purple line = Average Revenue
- X-axis shows months
- Y-axis shows revenue in currency format
```

### Step-by-Step Test

**Step 1: Verify Component Loads**
- [ ] Monthly Revenue chart is visible (not just loader)
- [ ] Chart takes up the 6x3 grid space
- [ ] No error message displayed

**Step 2: Verify Data Display**
- [ ] Two lines are visible on the chart
- [ ] Data points marked with dots on both lines
- [ ] Legend shows "Total Revenue" and "Average Revenue"

**Step 3: Verify Tooltip**
- [ ] Hover over any data point on the chart
- [ ] Tooltip appears showing:
  - Month name
  - Total Revenue (formatted as $X.XM or $XXK)
  - Average Revenue (formatted as $X.XM or $XXK)

**Step 4: Verify Responsive Design**
- [ ] Resize browser window (make narrower)
- [ ] Chart still visible and readable
- [ ] No text overlap or clipping

### Console Logging
You should see:
```
✅ [useDivisionMonthlyRevenue] Data loading...
✅ [useDivisionMonthlyRevenue] Successfully fetched X months of data
✅ [useDivisionMonthlyRevenue] Formatted chart data: [{ month: "Jan 2026", revenue: 5000000, ... }]
```

### Success Criteria
- [ ] Chart renders without spinner
- [ ] Two lines visible with data points
- [ ] Tooltip works on hover
- [ ] Legend shows both metrics
- [ ] No console errors
- [ ] Responsive on different screen sizes

---

## Test Suite 2: Geographic Distribution Map 🗺️

**Time:** 5-7 minutes
**Difficulty:** Medium
**Status:** 🔧 FIXED - Ready for detailed testing

### Setup
1. Navigate to Division Dashboard
2. Select any division
3. Stay on "Revenue Metrics" tab
4. Look for Geographic Distribution section

### Expected Behavior
```
BEFORE:
- Network request returns 200 with data
- Map shows blank/empty UI
- No countries highlighted
- Top Markets sidebar empty
- Developer tools show data in Network tab but UI empty

AFTER:
- Europe map displays
- Countries colored by revenue (dark blue = highest)
- Top 5 countries listed in left sidebar
- Remaining countries in "Others" dropdown
- Hover shows tooltip with revenue and customers
- Click to select country
- Zoom in/out buttons work
```

### Step-by-Step Test

**Step 1: Verify Map Renders**
- [ ] Map component is visible (not blank/empty)
- [ ] No "ChartLoader" spinner visible for extended time
- [ ] No red error message displayed

**Step 2: Verify Countries Are Colored**
- [ ] Multiple countries have different colors
- [ ] Darker colors = higher revenue countries
- [ ] Norway (NO) should be one of the darkest (usually top country)
- [ ] Color gradient from dark (top 5) to light (others)

**Step 3: Verify Top Markets Sidebar**
- [ ] Left sidebar shows "Top Markets" header
- [ ] Lists 5 countries with colored dots
- [ ] Countries sorted by revenue (highest first)
- [ ] Hover over country: background highlights
- [ ] Hover over map country: top markets row highlights

**Step 4: Verify Others Dropdown**
- [ ] "Others" button at bottom of sidebar
- [ ] Click to expand dropdown
- [ ] Shows remaining countries alphabetically
- [ ] Each country has color dot matching map
- [ ] Click country in dropdown: selects on map

**Step 5: Verify Hover Tooltip**
- [ ] Hover mouse over country on map
- [ ] Tooltip appears in top-right (doesn't obstruct map)
- [ ] Shows:
  - Country name (colored indicator)
  - "Customers: XXX,XXX"
  - "Revenue: $X.XM"
- [ ] Tooltip disappears when mouse leaves

**Step 6: Verify Click Selection**
- [ ] Click any country on map
- [ ] Country darkens/changes color
- [ ] Selection persists while map visible
- [ ] Click same country again: deselects
- [ ] Click in sidebar: same selection behavior

**Step 7: Verify Zoom Controls**
- [ ] Zoom buttons visible in top-right of map
- [ ] "+" button zooms in (increases %: 100% → 120% → 140%...)
- [ ] "−" button zooms out (decreases %, min 100%)
- [ ] Mouse wheel: scroll up zooms in, scroll down zooms out
- [ ] Zoom percentage displayed in middle (e.g., "120%")

**Step 8: Verify Pan/Drag**
- [ ] Click and drag map
- [ ] Map pans smoothly
- [ ] Cursor changes to grab hand
- [ ] Countries move with map movement

### Console Logging - Expected Messages

**Data Loading:**
```
[RegionDistribution] Hook data received: {
  divisionName: "Construction, Property & Infrastructure",
  isLoading: false,
  topCountriesCount: 5,
  otherCountriesCount: X,
  allCountriesCount: Y,
  totalCustomers: XXXXX,
  totalRevenue: XXXXXX,
  hasGetCountryByCode: true
}
```

**API Responses:**
```
[useGeographicDivisionRevenue] ✅ Revenue API response: X records
[useGeographicDivisionRevenue] Revenue sample: {
  country_code: "NO",
  country: "Norway",
  total_revenue: 5000000
}

[useGeographicDivisionRevenue] ✅ Churn API response: X records
[useGeographicDivisionRevenue] Churn sample: {
  country_code: "NO",
  total_customers: 150,
  churned_customers: 10
}
```

**Data Combination:**
```
[useGeographicDivisionRevenue] ✅ Combined data: {
  totalRecords: X,
  recordsWithChurnData: X,
  sample: { country_code: "NO", total_revenue: 5000000, total_customer: 150 }
}
```

**Transformation Complete:**
```
[useGeographicDivisionRevenue] ✅ Transformation complete: {
  topCountries: 5,
  otherCountries: X,
  totalCustomers: XXXXX,
  totalRevenue: XXXXXX.XX
}
```

### Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Map blank/empty | Churn API call failed | Check console for "Churn API response: 0 records" |
| Countries not colored | Data missing | Verify "totalRecords: X" matches expected countries |
| Sidebar empty | Top countries not extracted | Check transform log for "topCountries: 0" |
| Tooltip not appearing | Hover detection not working | May need click instead of hover on touch devices |
| Zoom buttons disabled | Already at min/max zoom | This is expected behavior |
| Map shifts on pan | SVG rendering issue | Refresh page, usually resolves |

### Success Criteria
- [ ] Map renders with colored countries
- [ ] Top 5 countries in sidebar
- [ ] Others dropdown works
- [ ] Hover tooltip shows data
- [ ] Click selection works
- [ ] Zoom in/out buttons work
- [ ] Pan/drag works smoothly
- [ ] Console shows all expected logs
- [ ] No error messages

---

## Test Suite 3: Backlog Trend (When Ready) 🟡

**Time:** 3-5 minutes
**Difficulty:** Medium
**Status:** ⏳ PENDING VERIFICATION

### Prerequisites
- Backlog trend hook must be implemented
- useOpenedVsResolvedTimeline hook should return data in correct format

### Setup
1. Navigate to Division Dashboard
2. Select any division with support case data
3. Click "Support Cases" tab
4. Look for "Opened vs Resolved Timeline" section

### Expected Behavior
```
Should show area chart with 3 lines:
- Opened (cyan/light blue)
- Resolved (blue)
- Backlog (orange/red) - cumulative (opened - resolved)
```

### Step-by-Step Test

**Step 1: Verify Component Loads**
- [ ] Chart area is visible
- [ ] No spinner visible for extended time
- [ ] No error messages

**Step 2: Verify Three Lines Display**
- [ ] Chart shows 3 distinct lines
- [ ] Different colors for each line
- [ ] Legend identifies all three metrics

**Step 3: Verify Data Accuracy**
- [ ] Opened line shows monthly opened tickets
- [ ] Resolved line shows monthly resolved tickets
- [ ] Backlog line shows cumulative trend (increasing pattern expected)

**Step 4: Verify Tooltip**
- [ ] Hover over data point
- [ ] Shows month and all 3 values
- [ ] Values match expected calculations

### Console Logging - Expected Messages
```
[useOpenedVsResolvedTimeline] Fetching opened tickets...
[useOpenedVsResolvedTimeline] Fetching resolved tickets...
[useOpenedVsResolvedTimeline] Combined data: { months: X, calculated: X }
```

### Success Criteria
- [ ] Chart renders without error
- [ ] Three lines visible with different colors
- [ ] Backlog line shows increasing cumulative trend
- [ ] Tooltip works and shows all 3 values
- [ ] Data matches API responses

---

## Testing with Different Divisions

Test each of these divisions to verify consistency:

1. **"Construction, Property & Infrastructure"**
   - Usually has high revenue in Nordic countries
   - Good test case for map visualization

2. **"Financial Services"**
   - Different geographic distribution
   - Good for testing data variation

3. **Any division with low data**
   - Test empty/partial state handling
   - Verify error messages display properly

### Test Procedure
For each division:
```
1. Select division
2. Verify Revenue Metrics tab:
   - Monthly Revenue chart shows data
   - Geographic map shows countries
3. Switch to Support Cases tab:
   - Backlog Trend shows data (if available)
4. Verify all interactions work
5. Check console has no errors
```

---

## Responsive Design Testing

Test components on different screen sizes:

### Desktop (1920x1080)
- All components fit without scrolling
- Tooltip positioning correct
- Dropdown doesn't go off-screen

### Tablet (768x1024)
- Components scale appropriately
- Sidebar might wrap
- Touch interactions work (if supported)

### Mobile (375x667)
- Sidebar switches to full-width
- Charts remain readable
- Interactions still work
- No horizontal scroll needed

### Test Steps
1. Open Developer Tools (F12)
2. Click responsive design mode icon (or Ctrl+Shift+M)
3. Select different screen sizes
4. Test each component on each size
5. Verify no broken layouts

---

## Performance Testing

### Expected Performance Metrics

| Operation | Target | Tolerance |
|-----------|--------|-----------|
| Page load | < 2s | ± 500ms |
| Chart render | < 500ms | ± 100ms |
| Map interaction | < 100ms | ± 50ms |
| Zoom/pan | 60 FPS | Smooth |
| Data update | < 1s | ± 200ms |

### How to Test

**Measure Load Time:**
1. Open DevTools → Performance tab
2. Refresh page
3. Record until page interactive
4. Compare to target

**Measure Interaction:**
1. Open DevTools → Console tab
2. Note timestamp before interaction
3. Perform action (hover, click, zoom)
4. Note timestamp of response
5. Calculate difference

**Check Frame Rate:**
1. Open DevTools → Performance tab
2. Record while panning/zooming map
3. Look for consistent 60 FPS
4. No sudden drops (unless network latency)

---

## Error Handling Testing

### Test Cases

**Test 1: Invalid Division**
1. Manually change URL to invalid division ID
2. **Expected:** Error message or empty state
3. **Not Expected:** White screen or console errors

**Test 2: Network Failure**
1. Open DevTools → Network tab
2. Throttle to "Offline"
3. Try to navigate/refresh
4. **Expected:** Error message
5. **Not Expected:** Spinning loader forever

**Test 3: Slow Network**
1. Throttle to "Slow 3G"
2. Navigate to division
3. **Expected:** Loader shown, then data
4. **Not Expected:** Timeout or white screen

**Test 4: Missing Data**
1. Select division with no support cases
2. Go to Support Cases tab
3. **Expected:** "No data available" message
4. **Not Expected:** Broken chart or error

---

## Sign-Off Checklist

After testing all three components, verify:

### Monthly Revenue Chart
- [ ] Component renders without placeholder
- [ ] Line chart visible with 2 lines
- [ ] Tooltip shows formatted currency
- [ ] Legend shows both metrics
- [ ] Responsive on all sizes
- [ ] No console errors

### Geographic Distribution Map
- [ ] Map renders with colored countries
- [ ] Top 5 countries in sidebar
- [ ] Others dropdown works
- [ ] Hover tooltip appears with correct data
- [ ] Click selection works
- [ ] Zoom in/out buttons work
- [ ] Pan/drag works smoothly
- [ ] All expected console logs present
- [ ] Responsive on all sizes
- [ ] No console errors

### Backlog Trend (When Available)
- [ ] Component renders
- [ ] 3 lines visible (opened, resolved, backlog)
- [ ] Backlog shows cumulative increase
- [ ] Tooltip works
- [ ] No console errors

### Overall
- [ ] No red error messages in UI
- [ ] Console clean (only info/debug logs)
- [ ] Performance acceptable
- [ ] Responsive on desktop/tablet/mobile
- [ ] All interactions smooth

---

## Reporting Issues

If you find a problem during testing:

1. **Document the issue:**
   - What were you doing?
   - What did you expect?
   - What actually happened?

2. **Collect evidence:**
   - Screenshot of problem
   - Console error messages
   - Network requests (in Network tab)
   - Browser/OS information

3. **Check existing docs:**
   - GEOGRAPHIC_DISTRIBUTION_FIX.md
   - INTEGRATION_TROUBLESHOOTING.md

4. **Report with:**
   - Clear title
   - Steps to reproduce
   - Expected vs actual
   - Evidence (screenshot/console logs)
   - Environment (browser, OS, screen size)

---

## Success Indicators

✅ **All Tests Pass When:**
- Monthly Revenue chart displays 2-line chart
- Geographic map shows colored countries
- All interactions work smoothly
- Console has expected debug logs
- No error messages
- Responsive on all devices
- Performance meets targets

🎉 **Ready for Production When:**
- All above criteria met
- Tested with 3+ different divisions
- Tested on desktop, tablet, mobile
- Team sign-off complete
- No outstanding issues

---

**Testing Status:** Ready to begin
**Estimated Time:** 20-30 minutes for full test suite
**Next Step:** Begin Test Suite 1
