// Metrics and item types for analytics components
export interface ItemMetrics {
    id: string;
    name: string;
    revenue: number;
    growth: number;
    customers: number;
    churnRisk: number;
    atRiskCustomers: number;
    revenueAtRisk: number;
}

export interface ModuleAdoption {
    moduleName: string;
    totalCustomers: number;
    adoptingCustomers: number;
    adoptionRate: number;
    revenue: number;
    revenuePerCustomer: number;
}

export interface ModulePair {
    moduleA: string;
    moduleB: string;
    bothCount: number;
    onlyACount: number;
    affinityScore: number;
    opportunityRevenue: number;
}

// Subitem type used across drill-down levels
export interface SubItem {
    id: string;
    name: string;
    revenue: number;
    risk: number;
}
