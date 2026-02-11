import { useMemo } from 'react';

export const useCustomerRetention = () => {
  const data = useMemo(() => [
    { month: 'Jan', retention: 94.2 },
    { month: 'Feb', retention: 94.8 },
    { month: 'Mar', retention: 95.1 },
    { month: 'Apr', retention: 95.6 },
    { month: 'May', retention: 96.2 },
    { month: 'Jun', retention: 96.5 },
  ], []);

  return { data };
};
