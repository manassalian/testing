> **Document:** Revenue Dashboard - Backend API
> **Created:** 2026-01-15
> **Last Updated:** 2026-02-10
> **Status:** Active

# Revenue Dashboard - Backend API

Express.js API server for the Revenue Dashboard application.

---

## 🚀 Quick Start

### Install Dependencies

```bash
cd backend
npm install
```

### Setup Environment

```bash
cp .env.example .env
# Edit .env with your configuration
```

### Run Development Server

```bash
npm run dev
```

Server will start at `http://localhost:3000`

---

## 📁 Project Structure

```
backend/
├── src/
│   ├── routes/           # API route definitions
│   │   ├── dashboard.ts  # Dashboard endpoints
│   │   └── index.ts      # Route aggregation
│   ├── controllers/      # Request handlers
│   │   └── dashboardController.ts
│   ├── services/         # Business logic
│   │   └── dashboardService.ts
│   ├── models/           # Data models (TODO: add when DB is ready)
│   ├── types/            # TypeScript types
│   │   └── index.ts      # Shared types with frontend
│   ├── middleware/       # Express middleware
│   │   └── errorHandler.ts
│   ├── config/           # Configuration
│   │   └── database.ts   # DB config (implement when ready)
│   └── server.ts         # Application entry point
├── package.json
├── tsconfig.json
└── .env
```

---

## 🔌 API Endpoints

### Health Check

```
GET /api/health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2026-02-06T10:00:00.000Z",
  "service": "revenue-dashboard-api"
}
```

### Business Units

```
GET /api/business-units
```

Returns array of all business units.

```
GET /api/business-units/:buId
```

Returns a single business unit by ID.

```
GET /api/business-units/:buId/products
```

Returns all products for a business unit.

### Products & Customers

```
GET /api/products/:productId/customers
```

Returns all customers for a product.

```
GET /api/customers/:customerId
```

Returns a single customer by ID.

### Metrics

```
GET /api/metrics?buId={optional}
```

Returns aggregated dashboard metrics. If `buId` is provided, returns metrics for that BU only.

### Search

```
GET /api/search?q={query}
```

Searches across business units, products, and customers.

---

## 🗄️ Database Integration (TODO)

The API currently returns mock data. To connect a real database:

### 1. Choose Your Database

- **PostgreSQL** (recommended for relational data)
- **MongoDB** (if you prefer document storage)
- **MySQL** (alternative relational DB)

### 2. Install Database Driver

```bash
# For PostgreSQL
npm install pg

# For MongoDB
npm install mongodb mongoose

# For MySQL
npm install mysql2
```

### 3. Implement Database Connection

Edit `src/config/database.ts`:

```typescript
import pg from 'pg';

export async function initDatabase() {
  const pool = new pg.Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  await pool.connect();
  return pool;
}
```

### 4. Update Services

Replace mock data in `src/services/dashboardService.ts` with database queries:

```typescript
export async function getBusinessUnits(): Promise<BusinessUnit[]> {
  const result = await db.query('SELECT * FROM business_units');
  return result.rows;
}
```

### 5. Database Schema

Create tables that match the types in `src/types/index.ts`:

```sql
CREATE TABLE business_units (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  revenue DECIMAL(15, 2),
  customer_count INTEGER,
  churn_rate DECIMAL(5, 2),
  health_score INTEGER,
  country VARCHAR(100)
);

CREATE TABLE products (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  business_unit_id VARCHAR(50) REFERENCES business_units(id),
  revenue DECIMAL(15, 2),
  customer_count INTEGER,
  churn_rate DECIMAL(5, 2),
  adoption_rate INTEGER
);

CREATE TABLE customers (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  product_id VARCHAR(50) REFERENCES products(id),
  revenue DECIMAL(15, 2),
  start_date TIMESTAMP,
  status VARCHAR(20),
  risk_score INTEGER,
  churn_probability DECIMAL(5, 2),
  last_activity_date TIMESTAMP,
  country VARCHAR(100),
  industry VARCHAR(100)
);
```

---

## 🔒 Authentication (TODO)

To add authentication:

### 1. Install Auth Library

```bash
npm install jsonwebtoken bcrypt
npm install -D @types/jsonwebtoken @types/bcrypt
```

### 2. Create Auth Middleware

```typescript
// src/middleware/auth.ts
import jwt from 'jsonwebtoken';

export function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
}
```

### 3. Protect Routes

```typescript
// src/routes/dashboard.ts
import { requireAuth } from '@/middleware/auth';

router.get('/business-units', requireAuth, dashboardController.getBusinessUnits);
```

---

## 🧪 Testing

### Setup Testing

```bash
npm install -D vitest @vitest/ui supertest @types/supertest
```

### Write Tests

```typescript
// src/controllers/dashboardController.test.ts
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../server';

describe('Dashboard API', () => {
  it('should return business units', async () => {
    const response = await request(app)
      .get('/api/business-units')
      .expect(200);

    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.length).toBeGreaterThan(0);
  });
});
```

### Run Tests

```bash
npm test
```

---

## 📦 Deployment

### Build for Production

```bash
npm run build
```

This creates compiled JavaScript in the `dist/` folder.

### Run Production Server

```bash
npm start
```

### Environment Variables (Production)

Set these in your deployment environment:

```bash
NODE_ENV=production
PORT=3000
FRONTEND_URL=https://yourdomain.com
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=revenue_dashboard
DB_USER=prod_user
DB_PASSWORD=secure_password
```

### Deployment Options

- **Railway** - Easy Node.js hosting
- **Render** - Free tier available
- **Heroku** - Classic PaaS
- **AWS EC2/ECS** - Full control
- **DigitalOcean App Platform** - Simple and affordable

---

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `NODE_ENV` | Environment | `development` |
| `FRONTEND_URL` | Frontend origin for CORS | `http://localhost:5173` |
| `DB_HOST` | Database host | `localhost` |
| `DB_PORT` | Database port | `5432` |
| `DB_NAME` | Database name | `revenue_dashboard` |
| `DB_USER` | Database user | `postgres` |
| `DB_PASSWORD` | Database password | - |

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use a different port
PORT=3001 npm run dev
```

### CORS Errors

Make sure `FRONTEND_URL` in `.env` matches your frontend URL:

```bash
FRONTEND_URL=http://localhost:5173
```

### TypeScript Path Alias Errors

Make sure `tsconfig.json` has correct path mappings and you're using `tsx` to run the server (not plain `node`).

---

## 📚 Resources

- [Express.js Documentation](https://expressjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---

## 🎯 Next Steps

- [ ] Implement database connection
- [ ] Add authentication middleware
- [ ] Write API tests
- [ ] Add input validation (use Zod)
- [ ] Implement pagination for large datasets
- [ ] Add logging (Winston or Pino)
- [ ] Set up monitoring (Sentry, DataDog, etc.)
- [ ] Add rate limiting
- [ ] Document API with Swagger/OpenAPI

---

**Current Status**: Mock data API - ready for database integration
