> **Document:** Project Reorganization Plan
> **Created:** 2026-02-10
> **Last Updated:** 2026-02-10
> **Status:** Active

# 🗂️ Project Reorganization Plan

## Current Issues

1. ❌ **Confusing folder structure** - `Global/`, `Shared/`, `common/`
2. ❌ **Unfinalized visuals mixed with finalized**
3. ❌ **No clear separation** of what's ready vs in-progress

## New Structure (Proposed)

```
src/
├── components/
│   ├── common/                    ← FINALIZED reusable components
│   │   ├── KPICard/              ✅ Ready
│   │   ├── BentoGrid/            ✅ Ready
│   │   ├── Selector/             ✅ Ready (moved from Shared)
│   │   └── [other finalized]
│   │
│   ├── features/                  ← STAGE-SPECIFIC components
│   │   ├── Investigation/        ✅ Keep (navigation controller)
│   │   ├── Stage0_Portfolio/
│   │   ├── Stage1_BU/            ✅ Keep (only finalized parts)
│   │   ├── Stage2_Product/
│   │   ├── Stage3_SubProduct/
│   │   ├── Stage4_Item/
│   │   └── Stage5_Customer/
│   │
│   └── storage/                   ← NEW: Work-in-progress visuals
│       ├── charts/
│       │   ├── RegionDistribution/
│       │   ├── RevenueTrend/
│       │   ├── ChurnRisk/
│       │   ├── RevenueScatter/
│       │   └── [other charts]
│       ├── widgets/
│       │   ├── MosaicGrid/
│       │   ├── MicroBar/
│       │   ├── TenureDistribution/
│       │   └── [other widgets]
│       └── README.md             ← "Components in design phase"
│
├── hooks/                         ← Custom hooks (logic)
│   ├── usePortfolioKPIs.ts       ✅ Ready
│   ├── useBUKPIs.ts              ✅ Ready
│   └── [future hooks]
│
└── [other folders]
```

---

## What to Keep, Move, or Archive

### ✅ KEEP AS-IS

1. **Investigation/** folder
   - Purpose: Main navigation/routing
   - Status: Core infrastructure
   - Action: No changes needed

2. **Stage1_BU/** content
   - Status: Finalized
   - Action: Keep current structure

### 📦 MOVE TO `common/`

From `Shared/` (finalized components):
- ✅ `Selector/` → `common/Selector/`

From `Global/`:
- ⚠️ `TenureDistribution/` → Review first, then `common/` or `storage/`

### 🗄️ MOVE TO `storage/`

**From Stage0_Portfolio:**
- `RegionDistribution/` → `storage/charts/`
- `RevenueTrend/` → `storage/charts/`
- `ChurnRisk/` → `storage/charts/`
- `RevenueScatter/` → `storage/charts/`
- `GeoRiskHeatmap/` → `storage/charts/`
- `BusinessUnitCards/` → `storage/widgets/`
- `AnalyticsBentoGrid/` → `storage/layouts/`

**From Stage2_Product:**
- `ModuleComposition/` → `storage/charts/`
- `ModuleInsights/` → `storage/widgets/`

**From Stage3_SubProduct:**
- `ItemLevelDistribution/` → `storage/charts/`
- `ItemInsights/` → `storage/widgets/`

**From Stage4_Item:**
- `TenureHistogram/` → `storage/charts/`
- `CustomerRegistry/` → `storage/widgets/`

**From Shared/ (not finalized):**
- `MosaicGrid/` → `storage/widgets/`
- `MicroBar/` → `storage/widgets/`

### 🗑️ DELETE

- `Global/` folder (after moving TenureDistribution)
- `Shared/` folder (after moving components)

---

## Step-by-Step Migration

### Phase 1: Setup (Do this first) ✅

```bash
# 1. Create storage structure
mkdir -p src/components/storage/{charts,widgets,layouts}

# 2. Create storage README
```

### Phase 2: Move Components

```bash
# Move finalized to common
mv src/components/features/Shared/Selector src/components/common/

# Move unfinalized to storage/charts
mv src/components/features/Stage0_Portfolio/RegionDistribution src/components/storage/charts/
mv src/components/features/Stage0_Portfolio/RevenueTrend src/components/storage/charts/
mv src/components/features/Stage0_Portfolio/ChurnRisk src/components/storage/charts/
mv src/components/features/Stage0_Portfolio/RevenueScatter src/components/storage/charts/
mv src/components/features/Stage0_Portfolio/GeoRiskHeatmap src/components/storage/charts/

# Move widgets to storage/widgets
mv src/components/features/Stage0_Portfolio/BusinessUnitCards src/components/storage/widgets/
mv src/components/features/Shared/MosaicGrid src/components/storage/widgets/
mv src/components/features/Shared/MicroBar src/components/storage/widgets/
mv src/components/features/Global/TenureDistribution src/components/storage/widgets/

# Move layouts
mv src/components/features/Stage0_Portfolio/AnalyticsBentoGrid src/components/storage/layouts/
```

### Phase 3: Update Imports

Update any imports referencing moved components.

### Phase 4: Clean Up

```bash
# Remove empty folders
rmdir src/components/features/Global
rmdir src/components/features/Shared
```

---

## Storage Folder Purpose

### `components/storage/` - What is it?

**Think of it as:** A garage for car parts while you're building/designing the car.

**Purpose:**
- 🔧 Components in design phase
- 🔧 Components being redesigned
- 🔧 Components not yet integrated into Bento Grid
- 🔧 Components you might reuse later

**Not for:**
- ❌ Finalized, production-ready components (those go in `common/`)
- ❌ Stage-specific components (those stay in `features/StageX/`)
- ❌ Broken/deprecated code (delete those)

### How to Use Storage

```tsx
// While designing a new chart:
import ChartFromStorage from '@/components/storage/charts/MyChart';

// Test it in your dashboard
<BentoGridItem size="6x2">
  <ChartFromStorage data={data} />
</BentoGridItem>

// Once finalized:
// 1. Move to common/
// 2. Create hook if needed
// 3. Update imports
// 4. Delete from storage
```

---

## Benefits of New Structure

### Before (❌ Confusing)
```
Where is Selector? Is it Shared or common?
Where is TenureDistribution? Global or Stage0?
Which components are ready to use?
```

### After (✅ Clear)
```
common/       → Ready to use anywhere
features/     → Stage-specific, finalized
storage/      → Work in progress, being designed
```

**Crystal clear!** 🎯

---

## Next Steps: Designing Visuals One by One

### Workflow:

1. **Pick a visual from storage**
   ```
   Example: RegionDistribution
   ```

2. **Design it using Bento Grid**
   ```tsx
   <BentoGridItem size="6x2" title="Regional Distribution">
     <RegionDistribution />
   </BentoGridItem>
   ```

3. **Test different sizes**
   - Try `3x2`, `4x2`, `6x2`, `6x3`
   - Find the perfect fit

4. **Finalize the component**
   - Clean up code
   - Add proper props
   - Document usage

5. **Move to `common/` if reusable**
   - Or keep in `storage/charts/` until needed

6. **Repeat for next visual**

---

## Communication Standard

### When discussing work:

**Clear:** "Let's design the RegionDistribution chart from storage. I'm thinking 6x2 in the Bento grid."

**Everyone knows:**
- What: RegionDistribution
- Where: In storage (not finalized)
- Size: 6 columns × 2 rows (50% width, 400px tall)

---

## Files to Create

### 1. Storage README
**File:** `src/components/storage/README.md`

```markdown
# Component Storage

Components in this folder are **work in progress** and being designed.

## Current Status

### Charts
- [ ] RegionDistribution - Needs size optimization
- [ ] RevenueTrend - Needs color scheme
- [ ] ChurnRisk - Ready for review
- [ ] RevenueScatter - In design
- [ ] GeoRiskHeatmap - Needs data hook

### Widgets
- [ ] BusinessUnitCards - Needs Bento integration
- [ ] MosaicGrid - Redesigning
- [ ] MicroBar - Ready for common/
- [ ] TenureDistribution - In review

### Layouts
- [ ] AnalyticsBentoGrid - Migrating to new Bento v2

## Workflow

1. Pick component
2. Design with Bento Grid
3. Test different sizes
4. Finalize
5. Move to common/ or integrate into stage
6. Delete from storage

## Rules

- ✅ Work-in-progress only
- ✅ Can use in development/testing
- ❌ Don't use in production
- ❌ Don't import into finalized features
```

---

## Summary

### Your Approach is Perfect ✅

1. **Storage folder** ✅ - Great idea
2. **Design one at a time** ✅ - Manageable
3. **Unit-based Bento Grid** ✅ - Clear communication
4. **Finalized vs WIP separation** ✅ - Professional

### What You Get

- 📁 Clean folder structure
- 🎯 Clear purpose for each folder
- 📐 Standardized layout system (Bento Grid units)
- 🔧 Organized workspace (storage/)
- 💪 Scalable architecture

---

Ready to implement? I can help with:
1. Running the migration commands
2. Creating the storage folder structure
3. Moving components systematically
4. Updating imports

Just say the word! 🚀
