export interface SubProduct {
  id: string;
  name: string;
  revenue: number;
  churn: number;
  risk: number;
}

export interface SubProductsResult {
  data: SubProduct[];
}

/**
 * Hook: useSubProducts
 * Retrieves all sub-products for a given Main Product Name.
 * TODO: Replace with real API call when backend is ready.
 */
export const useSubProducts = (_productName?: string | null): SubProductsResult => {
    return { data: [] };
};
