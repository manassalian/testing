# Mock Data Expansion Plan

## Current State vs Target

| Dimension | Current | Target (Real Data) | Gap |
|-----------|---------|-------------------|-----|
| **Countries** | 6 (NO, DK, SE, FI, IS, DE) | 12+ (add NL, UK, PL, AT, CH, etc.) | Missing 6+ countries |
| **Customers** | 100 | 500+ | Need 400+ more |
| **Products** | 30 | 80-100 (all sub-items) | Need 50-70 more |
| **Revenue Records** | ~2,000 | 15,000+ | Need 10x more |
| **Industries** | 10 | 20+ | Need more variety |

## Expansion Strategy

### 1. Geography (12 → 15 countries)

**Nordic (5)**: NO, DK, SE, FI, IS
**DACH (3)**: DE, AT, CH
**BeNeLux (3)**: NL, BE, LU
**UK+Ireland (2)**: UK, IE
**Eastern (2)**: PL, EE

### 2. Products (30 → 100 items)

**Construction (15 items)**:
- Vehicle Management (5 variants)
- Hour Registration (4 variants)
- Quality Assurance (3 variants)
- Material Management (3 variants)

**Energy (25 items)**:
- Energy Management (8 variants)
- Invoicing (6 variants)
- Metering (5 variants)
- Reporting (6 variants)

**Healthcare (40 items)**:
- Practice Management (12 variants)
- Clinical Systems (10 variants)
- Dental (8 variants)
- Document Management (10 variants)

**Facility Management (20 items)**:
- Maintenance (7 variants)
- Optimization (5 variants)
- Service (4 variants)
- Workplace (4 variants)

### 3. Customer Distribution

**By Country**:
- NO: 120 customers (largest market)
- DK: 100 customers
- SE: 90 customers
- DE: 80 customers
- FI: 60 customers
- NL: 40 customers
- UK: 35 customers
- Others: 75 customers

**Total: 600 customers**

### 4. Revenue Patterns

**By Business Unit**:
- Healthcare: 45% of revenue (largest)
- Energy: 28% of revenue
- Construction: 15% of revenue
- FM: 12% of revenue

**By Customer Size**:
- Enterprise (100K+ annual): 15%
- Mid-Market (20K-100K): 45%
- SMB (<20K): 40%

## Implementation

Will update:
1. `dimensions.ts` - Add all countries, 600 customers, 100 products
2. `facts.ts` - Generate 15K+ revenue records
3. Customer names - 200+ real company names
4. Industry mapping - 20+ industries
