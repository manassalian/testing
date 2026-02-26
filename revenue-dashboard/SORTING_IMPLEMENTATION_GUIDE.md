# Sorting Implementation for `get_paginated_customer_revenue`

## Summary
Added sorting support to the `/customer_analysis/customers/revenue` endpoint. Results can now be sorted by:
- `total_revenue` (default)
- `product_count`
- `product_item_count`

With sort order: `asc` or `desc` (default: `desc`)

---

## Implementation Details

### Files Modified

#### 1. **Backend Schema** (`backend/app/schemas/customer_analysis.py`)
Added two new optional fields to `CustomerRevenueFilterRequest`:
```python
sort_by: Optional[str] = Field(default="total_revenue", description="Sort by: total_revenue, product_count, or product_item_count")
sort_order: Optional[str] = Field(default="desc", description="Sort order: asc or desc")
```

#### 2. **Endpoint** (`backend/app/api/v1/endpoints/customer_analysis.py`)
Updated `get_customers()` to pass new parameters to service:
```python
return await CustomerAnalysisService.get_customers(
    ...,
    sort_by=payload.sort_by,
    sort_order=payload.sort_order,
)
```

#### 3. **Service** (`backend/app/services/customer_analysis.py`)
Updated `get_customers()` signature to accept and forward new parameters:
```python
async def get_customers(
    ...,
    sort_by: Optional[str] = "total_revenue",
    sort_order: Optional[str] = "desc",
)
```

#### 4. **Repository** (`backend/app/repositories/customer_analysis.py`)
**Key Change**: Replaced static `.order_by(SubscriptionRevenueLabeled.Customer)` with dynamic sorting:

```python
# Dynamic sort mapping
sort_map = {
    "total_revenue": func.sum(SubscriptionRevenueLabeled.Revenue),
    "product_count": func.count(distinct(SubscriptionRevenueLabeled.Main_Product_Name)),
    "product_item_count": func.count(distinct(SubscriptionRevenueLabeled.Product_Item_Name)),
}

# Get sort column, default to total_revenue if invalid
sort_col = sort_map.get(sort_by, func.sum(SubscriptionRevenueLabeled.Revenue))

# Apply sort order
order_expr = sort_col.asc() if sort_order == "asc" else sort_col.desc()

base_query = (...).order_by(order_expr)
```

**Important**: Sorting is applied **before** pagination (`.limit(limit).offset(offset)`), ensuring correct page slices.

---

## API Usage

### Example 1: Default Sorting (Total Revenue, Descending)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "page": 1,
    "limit": 10
  }'
```

### Example 2: Sort by Product Count (Ascending)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "page": 1,
    "limit": 10,
    "sort_by": "product_count",
    "sort_order": "asc"
  }'
```

### Example 3: Sort by Product Item Count (Descending) with Division Filter
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "page": 1,
    "limit": 10,
    "division": "EMEA",
    "sort_by": "product_item_count",
    "sort_order": "desc"
  }'
```

---

## Testing Checklist

Run these tests with the backend started (`uvicorn app.main:app --reload --port 8000`):

### ✅ Test 1: Default Sort (Total Revenue, Descending)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"page": 1, "limit": 5}'
```
**Expected**: Results sorted by total_revenue in descending order (highest first)

### ✅ Test 2: Sort by Product Count (Ascending)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"page": 1, "limit": 5, "sort_by": "product_count", "sort_order": "asc"}'
```
**Expected**: Results sorted by product_count in ascending order (lowest first)

### ✅ Test 3: Sort by Product Item Count (Descending)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"page": 1, "limit": 5, "sort_by": "product_item_count", "sort_order": "desc"}'
```
**Expected**: Results sorted by product_item_count in descending order (highest first)

### ✅ Test 4: Pagination Consistency
```bash
# Page 1
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"page": 1, "limit": 5, "sort_by": "total_revenue", "sort_order": "desc"}'

# Page 2 - should continue from page 1
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"page": 2, "limit": 5, "sort_by": "total_revenue", "sort_order": "desc"}'
```
**Expected**: Page 2 results continue in the same sort order as page 1 (rows 6-10)

### ✅ Test 5: Invalid Sort By (Should Default to Total Revenue)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"page": 1, "limit": 5, "sort_by": "invalid_field", "sort_order": "desc"}'
```
**Expected**: Results sorted by total_revenue (default fallback)

### ✅ Test 6: Combined Filters + Sorting
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "page": 1,
    "limit": 10,
    "division": "EMEA",
    "bu": "Cloud",
    "main_product": "Product A",
    "sort_by": "product_count",
    "sort_order": "asc"
  }'
```
**Expected**: Filtered results (EMEA, Cloud, Product A) sorted by product_count ascending

---

## Performance Considerations

1. **Aggregation**: Sorting is done on aggregated values (SUM, COUNT, etc.), which are computed in the database
2. **Pagination Order**: Sorting happens BEFORE pagination (in SQL), which is the correct approach
3. **Database Indexes**: Ensure indexes exist on:
   - `SubscriptionRevenueLabeled.Revenue` (for total_revenue sorting)
   - `SubscriptionRevenueLabeled.Main_Product_Name` (for product_count sorting)
   - `SubscriptionRevenueLabeled.Product_Item_Name` (for product_item_count sorting)

---

## Frontend Integration (Next Step)

When integrating into the frontend:

1. **Add sorting controls** (dropdowns/buttons) to the CustomerTable or customer page
2. **Update API call** to pass `sort_by` and `sort_order` in the request body
3. **Track sort state** in component or store (Zustand)
4. **Example hook update**:
   ```typescript
   export function useCustomerRevenue(
     page: number,
     sortBy: string = "total_revenue",
     sortOrder: string = "desc"
   ) {
     return useQuery({
       queryKey: ['customers', page, sortBy, sortOrder],
       queryFn: () =>
         backendApi.getCustomerRevenue({
           page,
           limit: 500,
           sort_by: sortBy,
           sort_order: sortOrder,
         }),
     })
   }
   ```

---

## Troubleshooting

### Issue: Sorting Not Working
- **Check**: Ensure `sort_by` is one of: `total_revenue`, `product_count`, `product_item_count`
- **Check**: Ensure `sort_order` is `asc` or `desc`
- **Check**: Verify backend logs for any SQL errors

### Issue: Pagination Inconsistent Across Pages
- **Root Cause**: Likely means sorting is being applied after pagination (wrong order)
- **Verify**: In SQL, `.order_by()` should appear **before** `.limit().offset()`
- **Status**: Implementation is correct ✅

### Issue: Unexpected Sort Results
- **Check**: Database might have NULL values in aggregated columns
- **Fix**: NULL values sort differently in SQL (usually first/last depending on ASCE/DESC)
- **Workaround**: Use `NULLS LAST` in ORDER BY clause if needed

---

## API Documentation Update

The Swagger/OpenAPI documentation automatically updates based on the schema changes:
- New fields appear in the request body example
- Default values are shown (total_revenue, desc)
- Descriptions are displayed in the UI

Visit `http://localhost:8000/docs` to see the updated schema.
