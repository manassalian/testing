# Revenue Dashboard v2 - Drill-Down Diagnostic System

> **Document:** Project README
> **Created:** 2026-01-XX (Initial project setup)
> **Last Updated:** 2026-02-10
> **Status:** Active - Main project documentation

A multi-stage investigative dashboard for analyzing revenue, products, and customer risk across business units.

---

## 🏗️ Project Structure

```
revenue-dashboard-v2-diagnostic/
├── frontend/              # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/    # UI components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── services/      # API client layer
│   │   ├── mocks/         # Demo data
│   │   ├── types/         # TypeScript types
│   │   ├── utils/         # Utility functions
│   │   └── App.tsx
│   ├── package.json
│   └── README.md
├── backend/               # Express.js API (optional)
│   ├── src/
│   │   ├── routes/        # API endpoints
│   │   ├── controllers/   # Request handlers
│   │   ├── services/      # Business logic
│   │   ├── types/         # Shared types
│   │   └── server.ts
│   ├── package.json
│   └── README.md
├── STRUCTURE.md           # Architecture guide
├── DATA_LAYER.md          # Data layer documentation
└── README.md              # This file
```

---

## 🚀 Quick Start

### Frontend Only (with Demo Data)

```bash
# Install and run frontend
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`

**Uses demo data by default** - no backend needed for development.

### Full Stack (Frontend + Backend API)

```bash
# Terminal 1: Backend
cd backend
# Activate venv if needed
uvicorn app.main:app --reload --port 8000

# Terminal 2: Frontend
cd frontend
npm install

# Edit .env to use real API
# VITE_USE_MOCK_DATA=false
# VITE_API_BASE_URL=http://localhost:8000/api/v1

npm run dev  # Runs on http://localhost:5173
```

---

## 📊 System Architecture

### Investigation Stages

| Stage | Focus | View |
|-------|-------|------|
| **Stage 0** | Portfolio Overview | All Business Units |
| **Stage 1** | BU Diagnostic | Products in BU |
| **Stage 2** | Product Deep-Dive | Modules/Sub-Products |
| **Stage 3** | Sub-Product Audit | Item-Level Distribution |
| **Stage 4** | Item Risk Console | Customer Matrix |
| **Stage 5** | Customer Inspector | Account Investigation |

### Data Flow

```
Component → Hook → Service → Demo Data (dev) | Real API (prod)
```

**Example**:
```typescript
<Dashboard />
  ↓ uses
useDashboardData()
  ↓ calls
fetchBusinessUnits()
  ↓ returns
DEMO_DATA (if VITE_USE_MOCK_DATA=true) OR API response
```

---

## 🎯 Key Features

### Current Implementation
- ✅ Multi-stage drill-down navigation
- ✅ Portfolio-level overview (Stage 0)
- ✅ BU diagnostics with product breakdown
- ✅ Item-level risk analysis
- ✅ Customer inspector panel
- ✅ Geographic risk heatmap
- ✅ Demo data layer (works without backend)

### Data Layer
- ✅ API-ready architecture
- ✅ Switch between demo/real data with env var
- ✅ Consistent mock data generation
- ✅ Type-safe API contracts
- ✅ Loading states and error handling

---

## 📖 Documentation

| File | Purpose |
|------|---------|
| [STRUCTURE.md](STRUCTURE.md) | MVP architecture guide, best practices |
| [frontend/DATA_LAYER.md](frontend/DATA_LAYER.md) | Data fetching patterns, API contracts |
| [frontend/MIGRATION_EXAMPLE.md](frontend/MIGRATION_EXAMPLE.md) | How to migrate from hardcoded to API data |
| [backend/README.md](backend/README.md) | Backend setup and API docs |

---

## 🔄 Development Modes

### Mode 1: Frontend Only (Default)

**When to use**: UI development, no backend needed

```bash
cd frontend
npm run dev
```

**Configuration**:
```bash
# .env
VITE_USE_MOCK_DATA=true
```

**What happens**: Uses demo data from `frontend/src/mocks/data/`

### Mode 2: Full Stack

**When to use**: Testing real API integration

```bash
# Terminal 1
cd backend
uvicorn app.main:app --reload --port 8000

# Terminal 2
cd frontend
npm run dev
```

**Configuration**:
```bash
# frontend/.env
VITE_USE_MOCK_DATA=false
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

**What happens**: Frontend makes HTTP requests to backend API

---

## 🗄️ Database Setup (Optional)

The backend currently returns mock data. To connect a database:

1. **Choose database**: PostgreSQL, MongoDB, MySQL
2. **Install driver**: `npm install pg` (or your DB client)
3. **Update** `backend/src/config/database.ts`
4. **Replace mock data** in `backend/src/services/` with queries
5. **Run migrations** to create tables

See [backend/README.md](backend/README.md) for detailed instructions.

---

## 🧪 Testing

### Frontend Tests

```bash
cd frontend
npm test
```

### Backend Tests

```bash
cd backend
npm test
```

---

## 📦 Production Build

### Frontend

```bash
cd frontend
npm run build
# Output: dist/ folder
```

Deploy the `dist/` folder to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting

### Backend

```bash
cd backend
npm run build
npm start
# Output: dist/ folder, runs compiled JS
```

Deploy to:
- Railway
- Render
- Heroku
- AWS EC2/ECS
- DigitalOcean

---

## 🔧 Environment Variables

### Frontend

```bash
# .env
VITE_USE_MOCK_DATA=true           # Use demo data (true) or API (false)
VITE_API_BASE_URL=http://localhost:3000/api  # Backend URL
```

### Backend

```bash
# .env
PORT=3000                          # Server port
NODE_ENV=development               # Environment
FRONTEND_URL=http://localhost:5173 # For CORS
DB_HOST=localhost                  # Database host (when implemented)
DB_NAME=revenue_dashboard          # Database name
```

---

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

### Backend
- **Express.js** - HTTP server
- **TypeScript** - Type safety
- **CORS** - Cross-origin support
- **Dotenv** - Environment config

### Future Additions
- **Database**: PostgreSQL / MongoDB
- **Authentication**: JWT / OAuth
- **Testing**: Vitest + React Testing Library
- **State Management**: Context API (already set up)

---

## 📋 Project Status

### ✅ Completed
- Frontend UI (6 stages)
- Component architecture
- Data layer structure
- Demo data generation
- API client abstraction
- Backend skeleton
- Type definitions

### 🚧 In Progress
- Component migration to use data layer
- Loading/error states UI
- Backend database integration

### 📝 TODO
- Connect real database
- Add authentication
- Write comprehensive tests
- API documentation (Swagger)
- Performance optimization
- Deployment setup

---

## 🤝 Contributing

1. Create a feature branch
2. Follow the patterns in `STRUCTURE.md`
3. Test with both mock and real data
4. Submit PR with description

---

## 📄 License

MIT

---

## 🔗 Quick Links

- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [Architecture Guide](STRUCTURE.md)
- [Data Layer Docs](frontend/DATA_LAYER.md)
- [Migration Examples](frontend/MIGRATION_EXAMPLE.md)

---

**Status**: Ready for development with demo data. Backend can be added when needed.
