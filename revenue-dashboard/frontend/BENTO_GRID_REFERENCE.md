> **Document:** Bento Grid Reference Guide
> **Created:** 2026-02-10
> **Last Updated:** 2026-02-10
> **Status:** Active

# 📐 Bento Grid Reference Guide

## Unit System

- **Grid:** 12 columns wide
- **Unit Height:** 1 unit = 150px ✨
- **Size Format:** `{columns}x{rows}` (e.g., `3x2` = 3 columns × 2 rows = 300px tall)

---

## 🎯 Quick Reference - Heights

| Size | Height | Common Use |
|------|--------|------------|
| x1 | 150px | Compact metrics, icons |
| x2 | 300px | Standard charts, cards |
| x3 | 450px | Detailed charts, maps |
| x4 | 600px | Large visualizations |

---

## 📊 Common Sizes

### Most Used (Recommended):

```
3x1  (25% × 150px)  - Small KPI card
6x2  (50% × 300px)  - Standard chart
3x2  (25% × 300px)  - Medium card
6x3  (50% × 450px)  - Large chart
12x2 (100% × 300px) - Full-width standard
```

### All Available Sizes:

**1 Row (150px):**
- `1x1`, `2x1`, `3x1`, `4x1`, `6x1`, `12x1`

**2 Rows (300px):**
- `1x2`, `2x2`, `3x2`, `4x2`, `6x2`, `12x2`

**3 Rows (450px):**
- `2x3`, `3x3`, `4x3`, `6x3`, `12x3`

**4 Rows (600px):**
- `3x4`, `4x4`, `6x4`, `12x4`

---

## 📏 Quick Reference Table

| Size | Columns | Rows | Width % | Height | Use Case |
|------|---------|------|---------|--------|----------|
| 3x1  | 3       | 1    | 25%     | 150px  | KPI card |
| 6x2  | 6       | 2    | 50%     | 300px  | Standard chart |
| 3x2  | 3       | 2    | 25%     | 300px  | Medium card |
| 4x2  | 4       | 2    | 33%     | 300px  | Wide card |
| 6x3  | 6       | 3    | 50%     | 450px  | Large chart |
| 12x2 | 12      | 2    | 100%    | 300px  | Full width |
| 12x3 | 12      | 3    | 100%    | 450px  | Full width large |

---

## 💡 Best Practices

1. **Each row should total 12 columns**
   - ✅ `6x2` + `6x2` = 12 ✓
   - ✅ `3x2` + `3x2` + `3x2` + `3x2` = 12 ✓

2. **Keep row heights consistent**
   - ✅ All x2 in one row
   - ✅ All x3 in another row

3. **Use flexbox for content**
   ```tsx
   <div className="flex flex-col h-full">
     <div>Header</div>
     <div className="flex-1">Chart fills remaining space</div>
   </div>
   ```

---

## 🎨 Communication Standard

When you say **"6x3"**, everyone knows:
- 6 columns = 50% width
- 3 rows = 450px tall
- Takes half the screen horizontally

**Crystal clear!** 🎯
