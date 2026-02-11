# 🗄️ Component Storage

> **Document:** Component Storage README
> **Created:** 2026-02-10
> **Last Updated:** 2026-02-10
> **Status:** Active

## Purpose

This folder contains **work-in-progress** components that are being designed or redesigned.

Think of it as a **workshop** where you:
- 🔧 Design components one at a time
- 🔧 Test different Bento Grid sizes
- 🔧 Iterate on visuals
- 🔧 Store components until they're production-ready

---

## Current Components

### Status Legend
- 🟡 **In Design** - Being actively worked on
- 🟢 **Ready** - Designed, needs integration
- 🔴 **Needs Work** - Has issues, needs redesign
- ⚪ **Not Started** - Waiting in queue

### Components List

**Currently in Storage (Moved 2026-02-10):**

**Charts/Visualizations:**
- [ ] 🟡 RegionDistribution (from Stage0_Portfolio)
- [ ] 🟡 RevenueTrend (from Stage0_Portfolio)
- [ ] 🟡 ChurnRisk (from Stage0_Portfolio)
- [ ] 🟡 RevenueScatter (from Stage0_Portfolio)
- [ ] 🟡 GeoRiskHeatmap (from Stage0_Portfolio)

**Widgets/UI:**
- [ ] 🟡 BusinessUnitCards (from Stage0_Portfolio)
- [ ] 🟡 MosaicGrid (from Shared)
- [ ] 🟡 MicroBar (from Shared)
- [ ] 🟡 TenureDistribution (from Global)

**Layouts:**
- [ ] 🟡 AnalyticsBentoGrid (from Stage0_Portfolio)

**Total:** 10 components ready for redesign!

---

## Workflow

### 1. Pick a Component
```
Today: Let's work on RegionDistribution
```

### 2. Design with Bento Grid
```tsx
<BentoGridItem size="6x2" title="Regional Distribution">
  <RegionDistribution />
</BentoGridItem>
```

### 3. Test Different Sizes
Try: `3x2`, `4x2`, `6x2`, `6x3` - Find the perfect fit!

### 4. Finalize
- Clean up code
- Add proper TypeScript types
- Create custom hook if needed
- Document props

### 5. Move to Production
- If reusable → Move to `components/common/`
- If stage-specific → Move to `features/StageX/`
- Delete from storage

### 6. Next Component!

---

## Rules

### ✅ DO:
- Use for components being actively designed
- Test different Bento Grid sizes here
- Iterate and experiment freely
- Keep old versions if unsure

### ❌ DON'T:
- Use in production code
- Import into finalized features
- Leave components here permanently
- Forget to update this README

---

## Using Components from Storage

```tsx
// While testing/designing:
import ChartFromStorage from '@/components/storage/components/MyChart';

// In your experimental dashboard:
<BentoGrid>
  <BentoGridItem size="6x2">
    <ChartFromStorage data={testData} />
  </BentoGridItem>
</BentoGrid>
```

---

## Graduation Criteria

A component is ready to leave storage when:
- ✅ Design is finalized
- ✅ Bento Grid size is determined
- ✅ Code is clean and typed
- ✅ Works with real data
- ✅ Tested in dashboard layout
- ✅ Has proper documentation

---

## Current Focus

**This Week:** Designing Stage 0 Portfolio visuals
- Priority 1: RegionDistribution
- Priority 2: RevenueTrend
- Priority 3: ChurnRisk

---

**Remember:** Storage is temporary! Keep things moving from here to production. 🚀
