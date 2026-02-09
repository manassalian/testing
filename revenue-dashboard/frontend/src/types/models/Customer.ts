// Customer and transaction types for customer inspector
export interface Transaction {
    month: string; // YYYYMM
    revenue: number;
    product: string;
}

export interface Customer {
    id: string;
    name: string;
    country: string;
    segment: 'Enterprise' | 'SMB';
    transactions: Transaction[];
}

// Extended customer type from ItemRiskConsole
export interface RiskCustomer {
    id: string;
    name: string;
    country: string;
    spend: number;
    risk: number;
    lastActive: string;
    trend: 'up' | 'stable' | 'down';
    primaryDriver: string;
}
