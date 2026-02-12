/**
 * Utility functions for formatting numbers and currency
 */

/**
 * Format revenue with K (thousands) or M (millions) suffix
 *
 * @param value - The revenue value to format
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted string with $ prefix and K/M suffix
 *
 * @example
 * formatRevenue(1500000) // "$1.5M"
 * formatRevenue(50000) // "$50.0K"
 * formatRevenue(500) // "$500"
 * formatRevenue(1234567, 2) // "$1.23M"
 */
export function formatRevenue(value: number, decimals: number = 1): string {
    if (value >= 1_000_000) {
        // Format as millions
        return `$${(value / 1_000_000).toFixed(decimals)}M`;
    } else if (value >= 1_000) {
        // Format as thousands
        return `$${(value / 1_000).toFixed(decimals)}K`;
    } else {
        // Format as-is for values < 1000
        return `$${value.toFixed(decimals)}`;
    }
}

/**
 * Format number with K (thousands) or M (millions) suffix (without $ prefix)
 *
 * @param value - The number value to format
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted string with K/M suffix
 *
 * @example
 * formatNumber(1500000) // "1.5M"
 * formatNumber(50000) // "50.0K"
 * formatNumber(500) // "500"
 */
export function formatNumber(value: number, decimals: number = 1): string {
    if (value >= 1_000_000) {
        return `${(value / 1_000_000).toFixed(decimals)}M`;
    } else if (value >= 1_000) {
        return `${(value / 1_000).toFixed(decimals)}K`;
    } else {
        return value.toString();
    }
}

/**
 * Format percentage with specified decimal places
 *
 * @param value - The percentage value (0-100)
 * @param decimals - Number of decimal places (default: 1)
 * @returns Formatted string with % suffix
 *
 * @example
 * formatPercentage(12.5) // "12.5%"
 * formatPercentage(99.999, 2) // "100.00%"
 */
export function formatPercentage(value: number, decimals: number = 1): string {
    return `${value.toFixed(decimals)}%`;
}
