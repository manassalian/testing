export interface ProductPortfolioSlice {
    name: string;
    value: number;
    businessUnit: string;
}

export interface ProductPortfolioResult {
    data: ProductPortfolioSlice[];
    totalRevenue: number;
}

/**
 * Hook: useProductPortfolio
 * Chart: ProductPortfolioDonut
 * TODO: Replace with real API call when backend is ready.
 */
export const useProductPortfolio = (_params?: { customerId?: string }): ProductPortfolioResult => {
    return { data: [], totalRevenue: 0 };
};
