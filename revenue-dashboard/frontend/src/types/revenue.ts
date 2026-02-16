export interface MonthlyRevenueDataPoint {
    month: string;  // YYYYMM format (e.g., "202601")
    revenue: number;
    formattedMonth?: string;  // Optional formatted display (e.g., "Jan 2026")
}
