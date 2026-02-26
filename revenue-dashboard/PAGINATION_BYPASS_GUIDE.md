# Pagination Bypass Guide - Customer Revenue API

## Overview

The `/customer_analysis/customers/revenue` endpoint now has automatic **pagination bypass** behavior:

- ✅ When `customer_id` **OR** `customer_name` is provided → **NO pagination** (return all results)
- ✅ When neither is provided → **Normal pagination** with `page` and `limit` parameters

This allows retrieving complete data for a specific customer without worrying about page limits.

---

## Implementation Details

### Modified Function
- **File**: `backend/app/repositories/customer_analysis.py`
- **Function**: `get_paginated_customer_revenue()`
- **Changes**:
  1. Detects if `customer_id` or `customer_name` is provided
  2. If yes → executes query without `.limit()` and `.offset()`
  3. Returns all matching records in a single response
  4. Adjusts pagination metadata in response (page=1, total_pages=1, has_next=False)

### Updated Schema
- **File**: `backend/app/schemas/customer_analysis.py`
- **Change**: Updated field descriptions to indicate pagination bypass behavior

---

## Use Cases

### ✅ Use Case 1: Browse All Customers (Paginated)
```json
{
  "page": 1,
  "limit": 50
}
```
**Result**: Returns 50 customers on page 1, with pagination controls

---

### ✅ Use Case 2: Get Specific Customer Data (No Pagination)
```json
{
  "customer_id": "CUST-12345"
}
```
**Result**: Returns ALL data for customer CUST-12345 (all products, items, etc.)

**Response**:
```json
{
  "page": 1,
  "limit": 3,                  // Actual count of results
  "total_records": 3,
  "total_pages": 1,
  "has_next": false,
  "has_previous": false,
  "data": [
    {
      "customer": "CUST-12345",
      "customer_name": "Acme Corp",
      "product_count": 3,
      "products": ["Product A", "Product B", "Product C"],
      "product_item_count": 8,
      "product_items": ["Item 1", "Item 2", ..., "Item 8"],
      "total_revenue": 500000.00,
      "average_revenue": 5000.00
    }
  ]
}
```

---

### ✅ Use Case 3: Get Customer by Name (No Pagination)
```json
{
  "customer_name": "Acme Corp"
}
```
**Result**: Returns ALL data for customer named "Acme Corp" (ignores page/limit)

---

### ✅ Use Case 4: Filter Division + Get Specific Customer (No Pagination)
```json
{
  "division": "EMEA",
  "customer_id": "CUST-12345",
  "sort_by": "product_count",
  "sort_order": "asc"
}
```
**Result**: Returns all products for CUST-12345 in EMEA, sorted by product count ascending

---

### ✅ Use Case 5: Filter by BU + Product + Get Customer (No Pagination)
```json
{
  "bu": "Cloud",
  "main_product": "Product A",
  "customer_name": "Acme Corp"
}
```
**Result**: Returns all Product A items sold to Acme Corp through the Cloud BU (no pagination)

---

## API Examples

### Example 1: Standard Pagination (Multiple Customers)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{
    "page": 1,
    "limit": 20,
    "sort_by": "total_revenue",
    "sort_order": "desc"
  }'
```

**Response**: Top 20 customers by revenue (pagination enabled)

---

### Example 2: Get Specific Customer (Pagination Disabled)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{
    "customer_id": "CUST-99999"
  }'
```

**Response**: ALL data for CUST-99999 (pagination bypassed)

---

### Example 3: Get Customer by Name with Division Filter (Pagination Disabled)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{
    "division": "APAC",
    "customer_name": "Microsoft",
    "sort_by": "product_item_count",
    "sort_order": "desc"
  }'
```

**Response**: ALL Microsoft products in APAC region (pagination bypassed)

---

## Response Structure Comparison

### Paginated Response (customer_id/customer_name NOT provided)
```json
{
  "page": 1,
  "limit": 50,
  "total_records": 12345,
  "total_pages": 247,
  "has_next": true,
  "has_previous": false,
  "data": [...]
}
```

### Non-Paginated Response (customer_id OR customer_name provided)
```json
{
  "page": 1,
  "limit": 8,               // Actual number of results
  "total_records": 8,       // Same as limit
  "total_pages": 1,
  "has_next": false,        // Always false
  "has_previous": false,    // Always false
  "data": [...]
}
```

---

## Frontend Integration

### Example: Customer Detail Hook

When fetching a specific customer's data, use customer_id:

```typescript
export function useCustomerRevenueDetail(customerId: string) {
  return useQuery({
    queryKey: ['customer-revenue', customerId],
    queryFn: () =>
      apiClient.post('/customer_analysis/customers/revenue', {
        customer_id: customerId,
        // Pagination params ignored when customer_id provided
        sort_by: 'total_revenue',
        sort_order: 'desc'
      }),
    enabled: !!customerId,
  })
}
```

### Example: Customer List Hook

When browsing all customers with pagination:

```typescript
export function useCustomerRevenueList(page: number, limit: number = 50) {
  return useQuery({
    queryKey: ['customer-revenue-list', page, limit],
    queryFn: () =>
      apiClient.post('/customer_analysis/customers/revenue', {
        page,
        limit,
        sort_by: 'total_revenue',
        sort_order: 'desc'
        // No customer_id/customer_name = pagination enabled
      }),
  })
}
```

---

## Edge Cases

| Scenario | Behavior |
|----------|----------|
| Only `customer_id` provided | ✅ Pagination disabled, all results returned |
| Only `customer_name` provided | ✅ Pagination disabled, all results returned |
| Both `customer_id` AND `customer_name` provided | ✅ Pagination disabled (both treated as customer filter) |
| `customer_id` + `page=2` + `limit=10` | ✅ Page/limit ignored, all results returned |
| `customer_name` + `division="EMEA"` | ✅ Both filters applied, pagination disabled |
| `customer_id` with multiple division filters | ✅ Returns customer data across all matching divisions |

---

## Performance Considerations

### When Pagination is Enabled
- Small result set (50-500 records)
- Fast response time
- Efficient database query with LIMIT/OFFSET

### When Pagination is Disabled (customer filter)
- Typically smaller result set (1-20 records per customer)
- All data retrieved in single query
- No N+1 query problems
- Still benefits from sorting optimization

---

## Testing Checklist

- [x] Default behavior (no filters) → pagination works
- [x] With customer_id → no pagination, all results
- [x] With customer_name → no pagination, all results
- [x] customer_id + division filter → pagination disabled
- [x] customer_name + bu filter → pagination disabled
- [x] Invalid sort_by with customer_id → defaults to total_revenue
- [x] page/limit params ignored when customer_id provided
- [x] Response metadata correct for non-paginated (total_pages=1, has_next=false)

---

## SQL Behavior

### Paginated Query (No Customer Filter)
```sql
SELECT ... FROM ...
GROUP BY customer, customer_name
ORDER BY <sort_expr>
LIMIT 50 OFFSET 0       -- Pagination applied
```

### Non-Paginated Query (With Customer Filter)
```sql
SELECT ... FROM ...
WHERE customer = 'CUST-12345'  -- Additional filter
GROUP BY customer, customer_name
ORDER BY <sort_expr>
-- NO LIMIT/OFFSET        -- Pagination bypassed
```

---

## Future Enhancements

Potential improvements to consider:
- Add `include_monthly_breakdown: bool` to return monthly revenue for customer
- Add `include_product_breakdown: bool` for detailed product revenue
- Add result caching for frequently accessed customers
- Add export format options (CSV, Excel) for non-paginated results
