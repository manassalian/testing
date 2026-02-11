> **Document:** Modular Dashboard Architecture - Complete Guide
> **Created:** 2026-02-10
> **Last Updated:** 2026-02-10
> **Status:** Active

# 🎯 Modular Dashboard Architecture - Complete Guide

## What We Built

A **modular, reusable component system** that solves your exact problem:

> *"I have to change the design of each KPI in every stage. The size, theme, and layout should be consistent across all stages, but their function might vary."*

---

## 🔴 The Problem (Before)

```
Stage0_Portfolio/
  └─ TopKPIs.tsx (380 lines)
Stage1_BU/
  └─ TopKPIs.tsx (380 lines)
Stage2_Product/
  └─ TopKPIs.tsx (380 lines)
Stage3_SubProduct/
  └─ TopKPIs.tsx (380 lines)

Total: 1,520 lines of duplicated code!
```

**Issues:**
- ❌ Change design → update 4 files
- ❌ Inconsistent styling
- ❌ Hard to maintain
- ❌ No modularity

---

## 🟢 The Solution (After)

```
components/common/
  ├─ KPICard.tsx (100 lines) ← SHARED DESIGN
  └─ KPIGrid.tsx (20 lines)   ← SHARED LAYOUT

hooks/
  ├─ usePortfolioKPIs.ts     ← STAGE 0 DATA
  ├─ useBUKPIs.ts            ← STAGE 1 DATA
  ├─ useProductKPIs.ts       ← STAGE 2 DATA
  └─ useCustomerKPIs.ts      ← STAGE 3 DATA

Stage0_Portfolio/
  └─ TopKPIs.tsx (6 lines) ← JUST COMPOSITION
Stage1_BU/
  └─ TopKPIs.tsx (6 lines) ← JUST COMPOSITION
...
```

**Benefits:**
- ✅ Change design → update 1 file
- ✅ Consistent everywhere
- ✅ Easy to maintain
- ✅ Fully modular

---

## 📚 Understanding Hooks

### What are Hooks?

**Hooks** are functions that let you "hook into" React features. Think of them as **tools** you can use in your components.

### Common Hooks:

```tsx
// 1. useState - Remember things
const [count, setCount] = useState(0);
// count = current value
// setCount = function to change it

// 2. useEffect - Do something after render
useEffect(() => {
  fetchData();  // Runs after component appears
}, [id]);       // Re-runs when 'id' changes

// 3. useMemo - Remember expensive calculations
const sortedData = useMemo(() => {
  return data.sort(); // Only recalculates when 'data' changes
}, [data]);
```

### Custom Hooks (What We Created):

Custom hooks are **your own tools** that combine React hooks to do specific tasks:

```tsx
// This is a custom hook!
function usePortfolioKPIs() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchKPIData().then(setData);
  }, []);

  return data;
}

// Use it anywhere:
function Dashboard() {
  const kpis = usePortfolioKPIs(); // ← Just works!
  return <div>{kpis}</div>;
}
```

**Why custom hooks?**
- ✅ Reuse logic across components
- ✅ Separate data from presentation
- ✅ Easier to test
- ✅ Cleaner code

---

## 🎨 The New Architecture Explained

### Layer 1: Shared Components (Design)

**File:** `components/common/KPICard/KPICard.tsx`

```tsx
// This component ONLY handles how KPIs LOOK
// It doesn't know WHERE the data comes from

<KPICard
  label="Total Revenue"
  value="$15.2M"
  trend="+12.5%"
  icon={DollarSign}
  color="emerald"
  chart={<YourChart />}
/>
```

**Key Points:**
- 🎨 Handles ALL visual design
- 🎨 Same look across all stages
- 🎨 Change once, updates everywhere

---

### Layer 2: Custom Hooks (Logic)

**File:** `hooks/usePortfolioKPIs.ts`

```tsx
// This hook ONLY handles WHAT data to show
// It doesn't know HOW it will be displayed

function usePortfolioKPIs() {
  // Could fetch from API:
  // const { data } = useQuery('portfolio-kpis', fetchKPIs);

  return [
    {
      id: 'revenue',
      label: 'Total Revenue',
      value: '$15.2M',
      trend: '+12.5%',
      // ... chart data
    },
    // ... more KPIs
  ];
}
```

**Key Points:**
- 📊 Handles data fetching
- 📊 Handles calculations
- 📊 Returns data in correct format
- 📊 Different for each stage

---

### Layer 3: Feature Components (Composition)

**File:** `Stage0_Portfolio/TopKPIs/TopKPIs.tsx`

```tsx
// This component just COMBINES the other two!

function TopKPIs() {
  const kpis = usePortfolioKPIs();  // ← Get data (hook)
  return <KPIGrid kpis={kpis} />;   // ← Show it (component)
}

// That's it! Just 3 lines!
```

**Key Points:**
- 🔗 Connects data + design
- 🔗 Stage-specific
- 🔗 Minimal code

---

## 🔄 How It All Works Together

```
┌─────────────────────────────────────────┐
│ USER SEES: Beautiful KPI Dashboard     │
└─────────────────────────────────────────┘
                    ↑
        ┌──────────────────────┐
        │   TopKPIs Component  │
        │  (3 lines of code)   │
        └──────────────────────┘
              ↙           ↘
     ┌──────────┐    ┌──────────────┐
     │ KPICard  │    │ usePortfolio │
     │Component │    │    KPIs      │
     │(Design)  │    │   (Data)     │
     └──────────┘    └──────────────┘
         ↑                  ↑
    ONE DESIGN        STAGE-SPECIFIC
    EVERYWHERE         CONTENT
```

---

## 💡 Real Example: Adding a New Stage

### Old Way (❌):
1. Copy entire TopKPIs.tsx (380 lines)
2. Change data
3. Hope design stays consistent
4. Maintain 4 separate files

### New Way (✅):

**Step 1:** Create hook (5 minutes)
```tsx
// hooks/useProductKPIs.ts
export function useProductKPIs({ productId }) {
  return [
    { label: 'Product MRR', value: '$142k', ... },
    { label: 'Active Users', value: '1,240', ... },
  ];
}
```

**Step 2:** Use it (1 minute)
```tsx
// Stage2_Product/TopKPIs.tsx
function TopKPIs({ productId }) {
  const kpis = useProductKPIs({ productId });
  return <KPIGrid kpis={kpis} />;
}
```

**Done!** Design is automatically consistent. ✨

---

## 🎯 Dynamic Bento Grid

### Fixed Component Sizes

```tsx
<BentoGrid>
  {/* Small: 1x1 */}
  <BentoGridItem size="small">
    <MetricCard />
  </BentoGridItem>

  {/* Wide: 3x1 */}
  <BentoGridItem size="wide">
    <RevenueTrend />
  </BentoGridItem>

  {/* Large: 2x2 */}
  <BentoGridItem size="large">
    <CustomerMap />
  </BentoGridItem>
</BentoGrid>
```

**Available Sizes:**
- `small`: 1×1 (250×200px)
- `medium`: 2×1 (500×200px)
- `large`: 2×2 (500×400px)
- `wide`: 3×1 (750×200px)
- `tall`: 1×2 (250×400px)
- `full`: 4×1 (full width)

**Why fixed sizes?**
- ✅ Consistent visual rhythm
- ✅ Easier responsive design
- ✅ No layout shift surprises
- ✅ Professional look

---

## 📖 What is useMemo?

### Simple Explanation:

**useMemo** = "Remember this, don't recalculate it"

```tsx
// WITHOUT useMemo (❌ Slow)
function Component() {
  // This runs EVERY TIME component renders
  const expensiveResult = calculateSomething();

  return <div>{expensiveResult}</div>;
}

// WITH useMemo (✅ Fast)
function Component() {
  // This ONLY runs when 'data' changes
  const expensiveResult = useMemo(() => {
    return calculateSomething();
  }, [data]);

  return <div>{expensiveResult}</div>;
}
```

### When to use it:

✅ **Use useMemo:**
- Creating arrays/objects
- Expensive calculations
- Complex transformations
- Chart configurations (like we did!)

❌ **Don't use useMemo:**
- Simple values (strings, numbers)
- Fast operations
- Values that change often

---

## 🚀 Migration Path

### Migrating Your Existing Components:

**1. Identify patterns** (5 min)
- What's the same across stages? → Shared component
- What's different? → Custom hook

**2. Create shared component** (30 min)
```tsx
// components/common/YourComponent/YourComponent.tsx
export function YourComponent({ data }) {
  return <div>Your design here</div>;
}
```

**3. Create custom hooks** (15 min per stage)
```tsx
// hooks/useStage0Data.ts
export function useStage0Data() {
  return { /* stage 0 data */ };
}

// hooks/useStage1Data.ts
export function useStage1Data() {
  return { /* stage 1 data */ };
}
```

**4. Update feature components** (5 min per stage)
```tsx
// Stage0/Component.tsx
function Component() {
  const data = useStage0Data();
  return <YourComponent data={data} />;
}
```

**5. Delete old code** (1 min) 🎉

---

## 📋 Next Steps

### Components to Migrate:

- [ ] RegionDistribution
- [ ] RevenueTrend
- [ ] ChurnRisk
- [ ] CustomerRegistry
- [ ] All chart components

### Follow This Pattern:

1. **Shared Component** → Design
2. **Custom Hook** → Data
3. **Feature Component** → Combine them

---

## 🎓 Learn More

### React Hooks:
- Official Docs: https://react.dev/reference/react
- Custom Hooks: https://react.dev/learn/reusing-logic-with-custom-hooks
- useMemo: https://react.dev/reference/react/useMemo

### Component Patterns:
- Composition: https://react.dev/learn/passing-props-to-a-component
- Separation of Concerns: https://en.wikipedia.org/wiki/Separation_of_concerns

---

## ❓ FAQ

**Q: Do I need to migrate everything now?**
A: No! Migrate gradually. Old and new can coexist.

**Q: Can I still customize individual stages?**
A: Yes! Pass different props to shared components, or create stage-specific variants.

**Q: What if I need a totally different design for one stage?**
A: Create a new shared component variant, or use className overrides.

**Q: Is this more code?**
A: Initially yes (shared components), but overall much less:
- Before: 4 × 380 = 1,520 lines
- After: 1 × 100 + 4 × 20 = 180 lines
- **Savings: 88%!**

---

## 🎉 Summary

### Before:
```
380 lines × 4 stages = 1,520 lines
Change design = Edit 4 files
Add stage = Copy 380 lines
```

### After:
```
1 shared component = 100 lines
4 custom hooks = 80 lines
4 feature files = 24 lines
Total = 204 lines

Change design = Edit 1 file ✨
Add stage = 20 lines ✨
```

**You now have:**
- ✅ Consistent design system
- ✅ Modular architecture
- ✅ Reusable components
- ✅ Easy maintenance
- ✅ Dynamic layouts

Welcome to modern React architecture! 🚀
