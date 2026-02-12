# KPI Refactoring Guide

This document identifies the changes made during the KPI components and hooks reorganization. Follow these steps to re-apply the refactoring if you need to reset your branch and pull fresh code.

## 1. Directory Structure Changes
The following directories were created:
- `src/components/common/widgets/KPI/`: Core KPI card and grid components.
- `src/components/common/charts/kpi/`: Individual chart components (Revenue, Churn, Tickets, etc.).
- `src/hooks/kpi/`: Data-fetching hooks for KPIs.

## 2. Core Components Created/Moved
| Original Location | New Location | Notes |
|-------------------|--------------|-------|
| `src/components/common/widgets/KPICard/KPICard.tsx` | `src/components/common/widgets/KPI/KPICard.tsx` | Switched to named export `KPICard`. |
| `src/components/common/widgets/KPICard/KPIGrid.tsx` | `src/components/common/widgets/KPI/KPIGrid.tsx` | Updated to import `KPICard` from new path. |
| N/A | `src/components/common/widgets/KPI/index.ts` | Exports both `KPICard` and `KPIGrid`. |

## 3. Chart Extraction
Inside `src/components/common/charts/kpi/`, the following charts were created to extract logic from `useDiagnosticKPIs`:
- `RevenueAreaChart.tsx`
- `ChurnLineChart.tsx`
- `TicketLineChart.tsx`
- `ResolutionAreaChart.tsx`
- `RiskAreaChart.tsx`
- `GrowthBarChart.tsx`

## 4. Hook Reorganization
| Original Location | New Location |
|-------------------|--------------|
| `src/hooks/useDiagnosticKPIs.tsx` | `src/hooks/kpi/useDiagnosticKPIs.tsx` |
| `src/hooks/useRevenueTrend.ts` | `src/hooks/kpi/useRevenueTrend.ts` |
| `src/hooks/useTicketTrends.ts` | `src/hooks/kpi/useTicketTrends.ts` |
| `src/hooks/useChurnTimeline.ts` | `src/hooks/kpi/useChurnTimeline.ts` |
| `src/hooks/useChurnRisk.ts` | `src/hooks/kpi/useChurnRisk.ts` |

## 5. Required Import Updates

### In `src/hooks/index.ts`:
Update the exports to point to the `kpi` subfolder:
```typescript
export * from './kpi/useRevenueTrend';
export * from './kpi/useChurnRisk';
export * from './kpi/useTicketTrends';
export * from './kpi/useChurnTimeline';
```

### In Wrapper Hooks (`useBUKPIs`, `usePortfolioKPIs`, etc.):
Update the imports:
```typescript
import { useDiagnosticKPIs } from '@/hooks/kpi/useDiagnosticKPIs';
import { KPICardProps } from '@/components/common/widgets/KPI/KPICard';
```

### In Stage View Components (`Stage1_BU.tsx`, etc.):
Update the widget import:
```typescript
import { KPIGrid } from '@/components/common/widgets/KPI';
```

### In Independent Charts (`ChurnRisk.tsx`, `RevenueTrend.tsx`, etc.):
Update the hook imports:
```typescript
import { useChurnRisk } from '@/hooks/kpi/useChurnRisk';
// or
import { useRevenueTrend } from '@/hooks/kpi/useRevenueTrend';
```

## 6. How to Restore from Backup
1. **Reset your branch**: `git reset --hard HEAD` (optional, if you want to clear current changes).
2. **Pull latest**: `git pull origin <branch>`.
3. **Move files back**:
   - Copy `kpi_refactor_backup/hooks/*` to `src/hooks/kpi/`
   - Copy `kpi_refactor_backup/components/widgets/*` to `src/components/common/widgets/KPI/`
   - Copy `kpi_refactor_backup/components/charts/*` to `src/components/common/charts/kpi/`
4. **Update Imports**: Refer to Section 5 or the samples in `kpi_refactor_backup/modified_consumers/` to fix the import paths in your fresh code.
5. **Delete Old Files**: Remove the old `useRevenueTrend.ts`, etc., from the root `src/hooks/` folder to avoid duplicates.
