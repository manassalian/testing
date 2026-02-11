# Chart Rendering Issue - Root Cause Analysis

> **Created:** 2026-02-11 00:15
> **Status:** Investigating systematic chart rendering failure

## Problem

ALL charts in BentoGrid fail to render:
- ✅ Headers/legends render
- ✅ Component structure loads
- ❌ Actual chart SVG is blank/invisible

## Affected Charts

1. RegionDistribution (map) - WAS blank, NOW works
2. RevenueScatter - Currently blank
3. RevenueTrend - Likely blank
4. ChurnRisk - Likely blank

## Root Cause Hypothesis

**ResponsiveContainer requires explicit pixel dimensions**

### How ResponsiveContainer Works:
```tsx
<ResponsiveContainer width="100%" height="100%">
  <ScatterChart>...</ScatterChart>
</ResponsiveContainer>
```

ResponsiveContainer needs:
1. Parent element with **explicit pixel height**
2. NOT just `flex-1` or `h-full`
3. NOT just percentages all the way up

### Current Chain:
```
BentoGridItem (min-h-[450px])           ← Has explicit height ✅
  └─ div p-4 flex-1 w-full min-h-0      ← Padding wrapper
     └─ Chart wrapper (flex-1 min-h-[350px])  ← Has min-h ✅
        └─ Chart root (h-full flex flex-col)  ← Uses h-full ❌
           └─ flex-1 container                ← No explicit height ❌
              └─ ResponsiveContainer 100% 100% ← Gets 0 height!
```

**The problem:** Too many layers of flex without explicit heights

## Solution

**Option 1: Fix each chart component**
- Add explicit height to root div
- Use `style={{ height }}` prop
- Add `min-h-[XXX]` for safety

**Option 2: Create ChartWrapper component**
- Handles dimensions properly
- Wraps all Recharts charts
- Ensures ResponsiveContainer gets valid dimensions

**Option 3: Fix BentoGridItem**
- Ensure children get explicit dimensions
- Pass height down as CSS variable

## Recommended Fix

Use Option 1 + ensure ALL chart components:
1. Accept `height` prop
2. Apply it: `style={{ height }}`
3. Have fallback: `min-h-[XXX]`
4. Chart container uses `min-h-0` for flexbox

## Files to Fix

- [x] RevenueScatter (just fixed)
- [ ] RevenueTrend
- [ ] ChurnRisk
- [ ] All other Recharts components
