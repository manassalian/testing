import { useMemo } from 'react';
export const useSubProductsByRevenue = () => {
  const data = useMemo(() => [
    { product: 'Module A', revenue: 520 },
    { product: 'Module B', revenue: 480 },
    { product: 'Module C', revenue: 420 },
    { product: 'Module D', revenue: 380 },
    { product: 'Module E', revenue: 320 },
    { product: 'Module F', revenue: 280 },
  ], []);
  return { data };
};
