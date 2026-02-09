// Date formatting utilities
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const getMonthName = (yyyymm: string): string => {
    const m = parseInt(yyyymm.slice(4)) - 1;
    return MONTH_NAMES[m] || yyyymm;
};

export const formatMonthYear = (yyyymm: string): string => {
    const year = yyyymm.slice(0, 4);
    const month = getMonthName(yyyymm);
    return `${month} ${year}`;
};
