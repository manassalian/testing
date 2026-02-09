// Currency formatting utilities
export const formatCurrency = (val: number): string =>
    new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0
    }).format(val);

export const formatCompactCurrency = (val: number): string => {
    if (val >= 1_000_000) {
        return `$${(val / 1_000_000).toFixed(1)}M`;
    }
    if (val >= 1_000) {
        return `$${(val / 1_000).toFixed(1)}k`;
    }
    return formatCurrency(val);
};
