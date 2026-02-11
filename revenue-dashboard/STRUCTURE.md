> **Document:** Drill-Down-First Diagnostic System | Project Architecture
> **Created:** 2026-01-10
> **Last Updated:** 2026-02-10
> **Status:** Reference

# Drill-Down-First Diagnostic System | Project Architecture

This document outlines the technical architecture, design philosophy, and implementation roadmap for the Revenue Diagnostic Dashboard. The system is engineered for **investigative depth**, moving beyond static metric tracking into a scoped, multi-level analytical deep-dive.

---

## 🏗️ Core Architecture

The project follows a **Modular Feature-Driven** structure. Instead of a monolithic layout, the system is divided into discrete "Views" and "Orchestrators" that respond to the global navigation scope.

### 1. The Scoped Orchestrator (`InvestigationView`)
The `InvestigationView` component acts as the "Director" of the application. It listens to the `scope` state and dynamically swaps the entire main canvas to the appropriate investigative stage.

### 2. Cascading State Logic
The system enforces context integrity through a strict hierarchy. Changing a parent scope (e.g., switching a Business Unit) triggers a cascading reset of all child states (Product, Item, Customer).

---

## 🔍 The Investigation Hierarchy

The investigative path is divided into 5 distinct stages, each increasing in data density and tactical granularity.

| Stage | Name | Focus | Core Components |
| :--- | :--- | :--- | :--- |
| **Stage 0** | **Portfolio OS** | Global BU Performance | `PortfolioLeadCard`, `GeoRiskHeatmap` |
| **Stage 1** | **BU Diagnostic** | Product Density & macro trends | `PortfolioBeeswarm`, `KPISection` |
| **Stage 2** | **Product Deep-Dive** | Module Composition | `MosaicGrid`, `CrossSellMatrix` |
| **Stage 3** | **Sub-Product Audit** | Item-Level Distribution | `MosaicGrid`, `AdoptionFunnel` |
| **Stage 4** | **Item Risk Console** | Granular Customer Matrix | `ItemPerformanceLeaderboard`, `RiskGrid` |
| **Stage 5** | **Customer Inspector**| Account-Specific Investigation | `AccountMetricTrace` (Overlay) |

---

## 🎨 UI/UX Philosophy: The "Adaptive" Protocol

The system is designed for high information density, prioritizing scanning speed and visual clarity.

### Adaptive Layout Density
The **Stage 1 & Stage 0** views adjust their UI complexity based on the volume of data:
*   **Visual Mode (Low Volume)**: High-impact cards with interactive micro-visualizations.
*   **Registry Mode (High Volume)**: Pro-grade compact data grids with integrated spark-lines for rapid scanning of large portfolios (e.g., Healthcare's 19+ products).

### The Pastel Protocol (Design Tokens)
Using a specific color-semantic mapping to indicate financial health instantly:
*   `indigo-700`: Primary focus, active selection, and growth.
*   `emerald-700`: Positive health, revenue retention, and stability.
*   `rose-700`: Churned revenue, high-risk flags, and leakage.
*   `slate-50/100`: Calm, low-contrast surfaces for secondary information.

---

## 📁 File System Organization (`frontend/src`)

```text
src/
├── components/
│   ├── charts/            # Pure D3/Visx charts (Beeswarm, Heatmap, Mosaic)
│   ├── features/          # Domain-specific logic
│   │   ├── Investigation/ # Orchestration & Stage Registry
│   │   ├── Stages/        # Standalone Stage implementations (S0 - S5)
│   │   ├── Shared/        # Reusable feature blocks (KPIs, Selectors)
│   │   └── Analytics/     # Matrix and Funnel logic
│   └── ui/                # Atomic design elements (Buttons, Inputs)
├── config/                # Hierarchy data & system constants
├── types/                 # Model definitions (Customer, BU, Product)
└── utils/                 # Data enrichment and math helpers
```

---

## 🚀 Implementation Roadmap

- [x] **Modular Refactoring**: Decouple Stages from `App.tsx` into standalone modules.
- [x] **Registry Implementation**: Create `StageRegistry` and `InvestigationView`.
- [x] **Customer Inspector**: Full implementation of the Stage 5 Slide-in Panel.
- [x] **Workspace Cleanup**: Consolidate root and remove placeholder directories.
- [ ] **Data Integration**: Connect mock generators to the unified `hierarchy.ts` config.
- [ ] **Advanced Analytics**: Implement the Module Cross-Sell and Adoption Funnel logic in Stage 2/3.
