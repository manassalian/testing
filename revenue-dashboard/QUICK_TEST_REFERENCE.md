# Quick Test Reference - Customer Revenue Sorting

**Start Backend**:
```bash
cd revenue-dashboard/backend
uvicorn app.main:app --reload --port 8000
```

**Get Auth Token**: Replace `<YOUR_TOKEN>` with actual bearer token from Keycloak

---

## Test 1: Default Sort (Total Revenue, Descending)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "page": 1,
    "limit": 5
  }'
```
✅ **Expected**: Top 5 customers by total_revenue (highest first)

---

## Test 2: Sort by Product Count (Ascending)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "page": 1,
    "limit": 5,
    "sort_by": "product_count",
    "sort_order": "asc"
  }'
```
✅ **Expected**: Customers with fewest products first (5 customers)

---

## Test 3: Sort by Product Item Count (Descending)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "page": 1,
    "limit": 5,
    "sort_by": "product_item_count",
    "sort_order": "desc"
  }'
```
✅ **Expected**: Customers with most product items first

---

## Test 4: With Division Filter + Custom Sort
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "page": 1,
    "limit": 5,
    "division": "EMEA",
    "sort_by": "total_revenue",
    "sort_order": "asc"
  }'
```
✅ **Expected**: EMEA customers sorted by lowest revenue first

---

## Test 5: Pagination Consistency
```bash
# Page 1
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{"page": 1, "limit": 5, "sort_by": "total_revenue", "sort_order": "desc"}'

# Page 2 (should continue page 1's sort order)
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{"page": 2, "limit": 5, "sort_by": "total_revenue", "sort_order": "desc"}'
```
✅ **Expected**: Page 2 continues where Page 1 left off in sort order

---

## Using Postman/Insomnia

1. Create POST request to: `http://localhost:8000/customer_analysis/customers/revenue`
2. Add header: `Authorization: Bearer <YOUR_TOKEN>`
3. Set body to JSON mode and paste any example above
4. Click Send

---

## Check Response Structure
```json
{
  "page": 1,
  "limit": 5,
  "total_records": 1234,
  "total_pages": 247,
  "has_next": true,
  "has_previous": false,
  "data": [
    {
      "customer": "CUST-001",
      "customer_name": "Customer Name",
      "product_count": 3,
      "products": ["Product A", "Product B", "Product C"],
      "product_item_count": 8,
      "product_items": ["Item 1", "Item 2", ...],
      "total_revenue": 500000.00,
      "average_revenue": 5000.00
    }
  ]
}
```

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `401 Unauthorized` | Check token validity or refresh token |
| `422 Validation Error` | Check JSON syntax, ensure sort_by is valid: `total_revenue`, `product_count`, or `product_item_count` |
| `500 Internal Server Error` | Check backend logs for SQL errors |
| Empty data array | Results might be out of range, try page 1 or check filters |

---

## Valid Values Reference

**sort_by**:
- `"total_revenue"` (default)
- `"product_count"`
- `"product_item_count"`

**sort_order**:
- `"asc"` (ascending)
- `"desc"` (descending, default)

**page**: 1, 2, 3, ... (integer ≥ 1)

**limit**: 1-500 (default 500)
