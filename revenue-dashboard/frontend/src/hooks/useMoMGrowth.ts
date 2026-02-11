import { useMemo } from 'react';

export const useMoMGrowth = () => {
    const data = useMemo(() => [
        { month: 'Jan', rate: 7.2 },
        { month: 'Feb', rate: 8.1 },
        { month: 'Mar', rate: 7.8 },
        { month: 'Apr', rate: 9.2 },
        { month: 'May', rate: 8.9 },
        { month: 'Jun', rate: 9.8 },
    ], []);

    return { data };
};
