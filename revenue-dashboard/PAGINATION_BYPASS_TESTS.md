# Pagination Bypass - Quick Test Reference

**Start Backend**:
```bash
cd revenue-dashboard/backend
uvicorn app.main:app --reload --port 8000
```

---

## Test 1: Normal Pagination (No Customer Filter)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "page": 1,
    "limit": 20
  }'
```
✅ **Expected**:
- `total_pages` = many
- `has_next` = true
- `data` length = 20 records

---

## Test 2: Pagination Bypass - By Customer ID
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "customer_id": "CUST-12345"
  }'
```
✅ **Expected**:
- `page` = 1
- `total_pages` = 1
- `has_next` = false
- `has_previous` = false
- `limit` = actual count of results
- `data` = ALL results for that customer

---

## Test 3: Pagination Bypass - By Customer Name
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "customer_name": "Acme Corp"
  }'
```
✅ **Expected**:
- `total_pages` = 1
- `has_next` = false
- `data` = ALL results for Acme Corp

---

## Test 4: Pagination Bypass - Customer ID + Division Filter
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "division": "EMEA",
    "customer_id": "CUST-12345",
    "sort_by": "product_count",
    "sort_order": "asc"
  }'
```
✅ **Expected**:
- Filters by EMEA + CUST-12345
- `total_pages` = 1 (pagination disabled)
- Results sorted by product_count ascending
- `data` = ALL CUST-12345 products in EMEA

---

## Test 5: Pagination Bypass - Customer Name + BU + Product Filter
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "bu": "Cloud",
    "main_product": "Product A",
    "customer_name": "Microsoft",
    "sort_by": "total_revenue",
    "sort_order": "desc"
  }'
```
✅ **Expected**:
- Filters: Cloud BU + Product A + Microsoft
- `total_pages` = 1 (pagination disabled)
- `data` = ALL Microsoft Product A items in Cloud BU

---

## Test 6: Pagination Params Ignored with Customer Filter
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "page": 5,
    "limit": 100,
    "customer_id": "CUST-12345"
  }'
```
✅ **Expected**:
- Pagination params (page: 5, limit: 100) are **ignored**
- `page` = 1 (reset to 1)
- `limit` = actual count of results
- `total_pages` = 1

---

## Test 7: Both Customer ID and Name (Both Treated as Filters)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "customer_id": "CUST-12345",
    "customer_name": "Acme Corp"
  }'
```
✅ **Expected**:
- Both filters applied (likely returns same customer)
- `total_pages` = 1 (pagination disabled)

---

## Test 8: Invalid Customer ID (Should Return Empty)
```bash
curl -X POST http://localhost:8000/customer_analysis/customers/revenue \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -d '{
    "customer_id": "INVALID-CUST-99999"
  }'
```
✅ **Expected**:
- `total_records` = 0
- `data` = [] (empty array)
- `total_pages` = 1

---

## Response Structure Comparison

### Paginated (Normal)
```json
{
  "page": 2,
  "limit": 50,
  "total_records": 5000,
  "total_pages": 100,
  "has_next": true,
  "has_previous": true,
  "data": [...]
}
```

### Non-Paginated (Customer Filter)
```json
{
  "page": 1,
  "limit": 12,
  "total_records": 12,
  "total_pages": 1,
  "has_next": false,
  "has_previous": false,
  "data": [...]
}
```

---

## Verify in Frontend Integration

When implementing pagination bypass in frontend:

```typescript
// Hook for customer-specific data (no pagination)
function useCustomerDetail(customerId: string) {
  return useQuery({
    queryKey: ['customer', customerId],
    queryFn: () =>
      api.post('/customer_analysis/customers/revenue', {
        customer_id: customerId
      })
  })
}

// Hook for customer list (with pagination)
function useCustomerList(page: number) {
  return useQuery({
    queryKey: ['customers', page],
    queryFn: () =>
      api.post('/customer_analysis/customers/revenue', {
        page,
        limit: 50
      })
  })
}
```

---

## Checklist

- [ ] Test 1: Normal pagination works
- [ ] Test 2: Customer ID disables pagination
- [ ] Test 3: Customer name disables pagination
- [ ] Test 4: Customer ID + filters works
- [ ] Test 5: Multiple filters + customer name works
- [ ] Test 6: Page/limit params ignored with customer filter
- [ ] Test 7: Both customer ID and name work together
- [ ] Test 8: Invalid customer returns empty

✅ All tests passing = Ready for production!
