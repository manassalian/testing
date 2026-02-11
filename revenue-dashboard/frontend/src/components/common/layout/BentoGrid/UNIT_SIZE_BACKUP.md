# Bento Grid Unit Size - Backup

> **Current Setting:** Testing 150px
> **Original Setting:** 200px
> **Date:** 2026-02-10

## Original Configuration (200px):
- 1 unit = 200px
- 2 units = 400px
- 3 units = 600px
- 4 units = 800px

## Testing Configuration (150px):
- 1 unit = 150px
- 2 units = 300px
- 3 units = 450px
- 4 units = 600px

## To Revert:
Change `auto-rows-[150px]` back to `auto-rows-[200px]` in BentoGrid.v2.tsx
And update all height calculations in SIZE_MAP (150 → 200, 300 → 400, etc.)
