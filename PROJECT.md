# Revenue Insights Dashboard - Project Documentation

> **Project:** Customer Health & Revenue Analytics Dashboard  
> **Version:** 2.0  
> **Last Updated:** February 2026  
> **Status:** Active Development

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Tech Stack](#tech-stack)
4. [Project Structure](#project-structure)
5. [Key Features](#key-features)
6. [Getting Started](#getting-started)
7. [Development Workflow](#development-workflow)
8. [API Integration](#api-integration)
9. [Authentication](#authentication)
10. [Testing](#testing)
11. [Deployment](#deployment)
12. [Contributing](#contributing)

---

## Project Overview

The **Revenue Insights Dashboard** is a comprehensive multi-level analytics platform designed for deep-dive revenue investigation and churn analysis. It provides a progressive disclosure interface that allows users to analyze portfolio health from a global level down to individual customer items.

### Core Purpose

- **Revenue Tracking**: Monitor and analyze revenue across all organizational levels
- **Churn Analysis**: Identify and track customer churn patterns and risks
- **Support Ticket Management**: Monitor ticket volume, resolution rates, and trends
- **Geographic Insights**: Visualize customer distribution and regional performance
- **Product Performance**: Analyze product health and revenue contribution

### Investigation Hierarchy

The system supports a 5-level drill-down navigation:

```
Overall Portfolio → Business Unit → Product → Sub-Product → Product Item
```

Each level provides progressively more granular insights into revenue, churn, and customer health metrics.

---

## Architecture

### System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend Layer                        │
│  React 19 + TypeScript + Vite + Tailwind CSS                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Overall    │  │      BU      │  │   Product    │     │
│  │  Dashboard   │→ │  Dashboard   │→ │  Dashboard   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│         ↓                 ↓                 ↓              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │         API Client Layer (Axios + React Query)      │   │
│  └─────────────────────────────────────────────────────┘   │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTP/REST API
┌───────────────────────────┴─────────────────────────────────┐
│                        Backend Layer                          │
│  Express.js + TypeScript + Node.js                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Routes     │→ │ Controllers  │→ │   Services   │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│         ↓                 ↓                 ↓              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Database Layer (PostgreSQL)            │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Frontend Architecture

**Component Structure:**
```
/components
  /common
    /widgets      - Reusable UI components (KPICard, Selector, etc.)
    /charts       - Chart wrapper components
    /layout       - Layout components (Sidebar, Header, Breadcrumbs)
  /features       - Feature-specific components (OverallPortfolio, Stage views)
  /storage        - Data storage and enrichment utilities
```

**State Management:**
- **Local State**: `useState` for component-level state
- **Context API**: Shared state (auth, filters, theme)
- **Server State**: React Query (`@tanstack/react-query`) for API data
- **Global State**: Zustand for complex state management

**Data Flow:**
```
Component → Custom Hook → API Service → Backend API → Database
                ↓
         React Query Cache
                ↓
         Component Re-render
```

### Backend Architecture

**Layered Architecture:**
```
Routes → Controllers → Services → Database
  ↓         ↓           ↓
Validation  Business    Data
           Logic      Access
```

**API Structure:**
- RESTful API design
- TypeScript for type safety
- Express.js middleware for CORS, authentication, error handling
- Modular route organization

---

## Tech Stack

### Frontend

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 19.2.4 | UI library |
| **TypeScript** | 5.9.3 | Type safety |
| **Vite** | 7.2.4 | Build tool & dev server |
| **Tailwind CSS** | 4.1.18 | Utility-first CSS framework |
| **React Router** | 7.13.0 | Client-side routing |
| **React Query** | 5.90.21 | Server state management |
| **Zustand** | 5.0.11 | Global state management |
| **Axios** | 1.13.5 | HTTP client |
| **Recharts** | 3.7.0 | Chart library |
| **React Simple Maps** | 3.0.0 | Geographic visualizations |
| **Framer Motion** | 12.34.0 | Animation library |
| **Keycloak JS** | 26.2.3 | Authentication |
| **React Hot Toast** | 2.6.0 | Toast notifications |
| **Lucide React** | 0.563.0 | Icon library |

### Backend

| Technology | Version | Purpose |
|------------|---------|---------|
| **Node.js** | Latest LTS | Runtime environment |
| **Express.js** | Latest | Web framework |
| **TypeScript** | Latest | Type safety |
| **PostgreSQL** | Latest | Relational database |
| **Keycloak** | Latest | Authentication server |

### Development Tools

- **Playwright**: End-to-end testing
- **Vitest**: Unit testing framework
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Git**: Version control

---

## Project Structure

```
Insights-eg/
├── revenue-dashboard/              # Main project directory
│   ├── frontend/                   # React frontend application
│   │   ├── src/
│   │   │   ├── components/         # React components
│   │   │   │   ├── common/         # Shared components
│   │   │   │   │   ├── widgets/    # Reusable UI widgets
│   │   │   │   │   ├── charts/     # Chart components
│   │   │   │   │   └── layout/     # Layout components
│   │   │   │   ├── features/       # Feature-specific components
│   │   │   │   └── storage/        # Data storage utilities
│   │   │   ├── hooks/              # Custom React hooks
│   │   │   ├── services/           # API client layer
│   │   │   ├── types/              # TypeScript type definitions
│   │   │   ├── utils/              # Utility functions
│   │   │   ├── mocks/              # Mock data for development
│   │   │   │   └── data/           # JSON mock data files
│   │   │   ├── App.tsx             # Root component
│   │   │   └── main.tsx            # Application entry point
│   │   ├── public/                 # Static assets
│   │   ├── tests/                  # Test files
│   │   ├── package.json            # Frontend dependencies
│   │   ├── tsconfig.json           # TypeScript configuration
│   │   ├── vite.config.ts          # Vite configuration
│   │   └── tailwind.config.js      # Tailwind CSS configuration
│   │
│   ├── backend/                    # Express.js backend API
│   │   ├── src/
│   │   │   ├── routes/             # API route definitions
│   │   │   ├── controllers/        # Request handlers
│   │   │   ├── services/           # Business logic layer
│   │   │   ├── models/             # Database models
│   │   │   ├── types/              # TypeScript types
│   │   │   ├── middleware/         # Express middleware
│   │   │   ├── config/             # Configuration files
│   │   │   └── server.ts           # Application entry point
│   │   ├── package.json            # Backend dependencies
│   │   └── tsconfig.json           # TypeScript configuration
│   │
│   ├── README.md                   # Project README
│   ├── PRD.md                      # Product Requirements Document
│   ├── api_checklist.json          # API integration tracking
│   └── prd.json                    # Feature tracking
│
├── revenue-dashboard-v2-diagnostic/ # Alternative version
├── UNDERSTANDING_BACKEND_AND_FRONTEND.md  # Educational guide
├── PROJECT.md                      # This file
└── README.md                       # Root README
```

---

## Key Features

### 1. Multi-Level Dashboard System

#### Overall Dashboard (Level 0)
- Portfolio-wide revenue overview
- Global churn rate analysis
- Support ticket metrics
- Geographic customer distribution
- Monthly revenue trends

#### Business Unit Dashboard (Level 1)
- BU-specific revenue and metrics
- Top products by revenue and churn risk
- Geographic performance analysis
- Channel usage distribution
- Monthly trends and patterns

#### Product Dashboard (Level 2)
- Product-level deep dive
- Sub-product breakdown
- Revenue and churn analysis
- Geographic revenue + churn overlay
- Channel distribution

#### Sub-Product Dashboard (Level 3)
- Sub-product granular analysis
- Product items list
- Risk-ranked item view
- Support ticket breakdown
- Regional performance

#### Product Item Dashboard (Level 4)
- Item-level customer analysis
- Top risk customers list
- Customer list grid with detailed metrics
- Support ticket status breakdown
- Case type distribution

### 2. Advanced Visualizations

- **Regional Distribution**: Interactive SVG donut charts with territory revenue density
- **Portfolio Beeswarm**: Dynamic distribution of account health and revenue exposure
- **Geo-Risk Heatmap**: Multi-metric heatmap for regional risk assessment
- **Tenure Histograms**: Visualizing customer longevity and churn correlation
- **Mosaic Grids**: Compact visualization of product performance across sectors
- **Monthly Trends**: Area/line charts for revenue, churn, and ticket trends

### 3. Intelligent Metrics

- **Financial Churn Exposure**: Calculated risk based on revenue and churn probability
- **Revenue Volatility**: Measure of revenue stability over time
- **Portfolio Drift**: Analysis of portfolio composition changes
- **Ticket Resolution Rate**: Percentage of resolved vs. total tickets
- **Churn Rate**: Percentage of customers who churned

### 4. Role-Based Access Control

- **Keycloak Integration**: Secure authentication and authorization
- **BU Mapping**: Users see only their assigned Business Units
- **Role-Based Navigation**: Access restrictions based on user roles
- **Token Management**: JWT token handling with auto-refresh

### 5. Advanced Filtering

- **Date Range**: Filter data by time period
- **Geography**: Filter by region/country
- **Channel**: Filter by sales/support channel
- **Case Type**: Filter by ticket category
- **Ticket Status**: Filter by open/closed/pending status

### 6. Responsive Design

- **Mobile-First**: Optimized for all screen sizes
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px), 2xl (1536px)
- **Touch-Friendly**: Mobile-optimized interactions
- **Collapsible Sidebar**: Mobile navigation support

---

## Getting Started

### Prerequisites

- **Node.js**: v18+ (LTS recommended)
- **npm**: v9+ or **yarn**: v1.22+
- **PostgreSQL**: v14+ (for backend database)
- **Keycloak**: Latest version (for authentication)

### Installation

#### 1. Clone the Repository

```bash
git clone <repository-url>
cd Insights-eg
```

#### 2. Frontend Setup

```bash
cd revenue-dashboard/frontend
npm install
```

#### 3. Backend Setup

```bash
cd revenue-dashboard/backend
npm install
```

#### 4. Environment Configuration

**Frontend** (`.env`):
```bash
VITE_USE_MOCK_DATA=true                    # Use mock data (true) or API (false)
VITE_API_BASE_URL=http://localhost:3000/api  # Backend API URL
VITE_KEYCLOAK_URL=http://localhost:8080     # Keycloak server URL
VITE_KEYCLOAK_REALM=your-realm              # Keycloak realm name
VITE_KEYCLOAK_CLIENT_ID=your-client-id      # Keycloak client ID
```

**Backend** (`.env`):
```bash
PORT=3000                                   # Server port
NODE_ENV=development                        # Environment
FRONTEND_URL=http://localhost:5173         # Frontend URL for CORS
DB_HOST=localhost                           # Database host
DB_PORT=5432                               # Database port
DB_NAME=revenue_dashboard                  # Database name
DB_USER=postgres                           # Database user
DB_PASSWORD=your_password                  # Database password
JWT_SECRET=your-secret-key                 # JWT secret
```

### Running the Application

#### Development Mode (Frontend Only)

```bash
cd revenue-dashboard/frontend
npm run dev
```

Frontend runs at `http://localhost:5173`  
Uses mock data by default - no backend needed.

#### Development Mode (Full Stack)

**Terminal 1 - Backend:**
```bash
cd revenue-dashboard/backend
npm run dev
```
Backend runs at `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd revenue-dashboard/frontend
npm run dev
```
Frontend runs at `http://localhost:5173`

### Building for Production

#### Frontend Build

```bash
cd revenue-dashboard/frontend
npm run build
```

Output: `dist/` folder (deploy to static hosting)

#### Backend Build

```bash
cd revenue-dashboard/backend
npm run build
npm start
```

Output: `dist/` folder (compiled JavaScript)

---

## Development Workflow

### Code Organization

1. **Components**: Keep components small and focused
2. **Hooks**: Extract reusable logic into custom hooks
3. **Types**: Define TypeScript types in `/types` directory
4. **Services**: API calls go in `/services` directory
5. **Utils**: Shared utility functions in `/utils`

### Development Modes

#### Mode 1: Frontend Only (Default)
- Uses mock data from `/mocks/data/`
- No backend required
- Fast development iteration
- Set `VITE_USE_MOCK_DATA=true`

#### Mode 2: Full Stack
- Frontend connects to backend API
- Real database queries
- End-to-end testing
- Set `VITE_USE_MOCK_DATA=false`

### Feature Development Process

1. **Plan**: Review PRD and create feature entry in `prd.json`
2. **Design**: Create component structure
3. **Implement**: Write code with mock data first
4. **Test**: Add tests and verify functionality
5. **Integrate**: Connect to API when ready
6. **Update**: Mark feature as complete in tracking files

### Code Quality Standards

- **TypeScript**: Strict mode enabled, no `any` types
- **ESLint**: Follow linting rules
- **Prettier**: Consistent code formatting
- **Component Structure**: Follow atomic design principles
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Code splitting, lazy loading, memoization

---

## API Integration

### API Structure

All API endpoints follow RESTful conventions:

```
GET    /api/business-units              # List all business units
GET    /api/business-units/:id          # Get single BU
GET    /api/business-units/:id/products # Get BU products
GET    /api/products/:id                # Get product details
GET    /api/products/:id/customers      # Get product customers
GET    /api/customers/:id               # Get customer details
GET    /api/metrics?buId={id}           # Get aggregated metrics
GET    /api/search?q={query}            # Search across entities
```

### API Client Layer

The frontend uses a centralized API client:

```typescript
// services/apiClient.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token interceptor
apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Mock Data System

When API is not ready, components use mock data:

**Location**: `/frontend/src/mocks/data/`

**Structure**:
```
mocks/data/
├── overall/
│   ├── revenue.json
│   ├── tickets.json
│   └── churn.json
├── bu/
│   ├── products.json
│   ├── revenue.json
│   └── geography.json
├── product/
├── subproduct/
└── item/
```

**Usage**:
```typescript
const useDashboardData = () => {
  const useMockData = import.meta.env.VITE_USE_MOCK_DATA === 'true';
  
  if (useMockData) {
    return useQuery({
      queryKey: ['dashboard'],
      queryFn: () => import('@/mocks/data/overall/revenue.json'),
    });
  }
  
  return useQuery({
    queryKey: ['dashboard'],
    queryFn: () => apiClient.get('/api/metrics'),
  });
};
```

### API Checklist Tracking

Track API integration status in `api_checklist.json`:

```json
[
  {
    "name": "getOverallRevenue",
    "level": "overall",
    "endpoint": "/api/v1/overall/revenue",
    "status": "ready",
    "integrated": true,
    "lastUpdated": "2026-02-20"
  }
]
```

**Status Values**:
- `ready`: API endpoint exists and tested
- `not_ready`: API endpoint not yet developed
- `pending`: API development in progress
- `deprecated`: API no longer used

---

## Authentication

### Keycloak Integration

The application uses Keycloak for authentication and authorization.

**Setup**:
1. Configure Keycloak realm and client
2. Set environment variables:
   ```bash
   VITE_KEYCLOAK_URL=http://localhost:8080
   VITE_KEYCLOAK_REALM=your-realm
   VITE_KEYCLOAK_CLIENT_ID=your-client-id
   ```

**Authentication Flow**:
```
1. User clicks "Login"
2. Redirect to Keycloak login page
3. User enters credentials
4. Keycloak returns JWT token + BU mapping
5. Store token securely
6. Redirect to dashboard
```

**Token Management**:
- Tokens stored in memory (not localStorage)
- Auto-refresh before expiration
- Token included in all API requests
- Logout clears tokens and redirects

**BU Mapping**:
- User's assigned Business Units returned during login
- Frontend filters data based on BU access
- Role-based navigation restrictions

---

## Testing

### Frontend Testing

**Unit Tests**:
```bash
cd revenue-dashboard/frontend
npm test
```

**End-to-End Tests (Playwright)**:
```bash
npm run test:e2e              # Run all E2E tests
npm run test:e2e:ui            # Run with UI
npm run test:e2e:headed        # Run in headed mode
npm run test:e2e:debug         # Debug mode
npm run test:e2e:report         # Show test report
```

**Test Structure**:
```
tests/
├── unit/                      # Unit tests
├── integration/               # Integration tests
└── e2e/                       # End-to-end tests
    ├── auth.spec.ts           # Authentication tests
    ├── date-filter.spec.ts    # Filter tests
    └── data-consistency.spec.ts # Data consistency tests
```

### Backend Testing

```bash
cd revenue-dashboard/backend
npm test
```

**Test Types**:
- Unit tests for services and utilities
- Integration tests for API endpoints
- Database tests for data operations

### Feature Tracking

Track feature implementation in `prd.json`:

```json
{
  "features": [
    {
      "id": "DASH-001",
      "category": "dashboard-overall",
      "description": "Overall dashboard displays all scorecards",
      "priority": "high",
      "passes": true,
      "implemented": true,
      "lastTested": "2026-02-20"
    }
  ]
}
```

---

## Deployment

### Frontend Deployment

**Build**:
```bash
cd revenue-dashboard/frontend
npm run build
```

**Deploy Options**:
- **Vercel**: Connect GitHub repo, auto-deploy
- **Netlify**: Drag & drop `dist/` folder
- **AWS S3 + CloudFront**: Upload to S3, configure CloudFront
- **GitHub Pages**: Use GitHub Actions for deployment

**Environment Variables** (Production):
```bash
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_KEYCLOAK_URL=https://auth.yourdomain.com
VITE_KEYCLOAK_REALM=production-realm
VITE_KEYCLOAK_CLIENT_ID=production-client-id
```

### Backend Deployment

**Build**:
```bash
cd revenue-dashboard/backend
npm run build
npm start
```

**Deploy Options**:
- **Railway**: Connect repo, auto-deploy
- **Render**: Connect repo, configure environment
- **Heroku**: Use Heroku CLI or GitHub integration
- **AWS EC2/ECS**: Docker container deployment
- **DigitalOcean App Platform**: Simple Node.js deployment

**Environment Variables** (Production):
```bash
NODE_ENV=production
PORT=3000
FRONTEND_URL=https://yourdomain.com
DB_HOST=your-db-host
DB_PORT=5432
DB_NAME=revenue_dashboard
DB_USER=prod_user
DB_PASSWORD=secure_password
JWT_SECRET=production-secret-key
```

### Database Setup

1. **Create Database**:
   ```sql
   CREATE DATABASE revenue_dashboard;
   ```

2. **Run Migrations**:
   ```bash
   npm run migrate
   ```

3. **Seed Data** (Optional):
   ```bash
   npm run seed
   ```

---

## Contributing

### Development Guidelines

1. **Branch Naming**: `feature/description`, `fix/description`, `docs/description`
2. **Commit Messages**: Follow conventional commits
3. **Code Review**: All PRs require review
4. **Testing**: Add tests for new features
5. **Documentation**: Update docs for API changes

### Pull Request Process

1. Create feature branch from `main`
2. Implement feature with tests
3. Update `prd.json` and `api_checklist.json`
4. Submit PR with description
5. Address review feedback
6. Merge after approval

### Code Standards

- **TypeScript**: Strict mode, no `any`
- **Components**: Functional components with hooks
- **Styling**: Tailwind CSS utility classes
- **Accessibility**: ARIA labels, keyboard navigation
- **Performance**: Lazy loading, code splitting

---

## Additional Resources

### Documentation Files

- **[PRD.md](revenue-dashboard/PRD.md)**: Product Requirements Document
- **[README.md](revenue-dashboard/README.md)**: Project README
- **[Backend README](revenue-dashboard/backend/README.md)**: Backend API documentation
- **[UNDERSTANDING_BACKEND_AND_FRONTEND.md](UNDERSTANDING_BACKEND_AND_FRONTEND.md)**: Educational guide

### External Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Query Documentation](https://tanstack.com/query/latest)
- [Express.js Documentation](https://expressjs.com/)
- [Keycloak Documentation](https://www.keycloak.org/documentation)

---

## Project Status

### ✅ Completed Features

- Multi-level dashboard system (5 levels)
- Component architecture and organization
- Mock data infrastructure
- API client abstraction layer
- Authentication with Keycloak
- Responsive design implementation
- Advanced visualizations
- Filter system
- Breadcrumb navigation

### 🚧 In Progress

- API integration for all endpoints
- Database schema implementation
- Comprehensive test coverage
- Performance optimization

### 📝 Planned Features

- Export functionality (CSV/Excel)
- Filter presets
- Dark mode support
- Real-time data updates
- Email alerts for high-risk customers
- Dashboard customization

---

## Support & Contact

For questions, issues, or contributions:

1. **GitHub Issues**: Report bugs or request features
2. **Documentation**: Check project documentation files
3. **Team**: Contact development team

---

**Last Updated**: February 2026  
**Maintained By**: Development Team
