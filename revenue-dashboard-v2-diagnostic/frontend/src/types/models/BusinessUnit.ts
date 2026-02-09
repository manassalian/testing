// Business Unit and Country types for Stage 0
export interface BUData {
    id: string;
    name: string;
    icon: string;
    revenue: string;
    revenueValue: number;
    growth: number;
    customers: number;
    churn: number;
    health: number;
}

export interface CountryData {
    id: string;
    name: string;
    code: string;
    revenue: number;
    customers: number;
    productCount: number;
    topBU: string;
    topBUPercent: number;
}

// Product hierarchy types
export interface Product {
    id: string;
    name: string;
}

export interface BusinessUnit {
    id: string;
    name: string;
    products: Product[];
}
