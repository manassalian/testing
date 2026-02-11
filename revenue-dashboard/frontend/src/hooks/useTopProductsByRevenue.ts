import { useMemo } from 'react';

export const useTopProductsByRevenue = () => {
  const data = useMemo(() => [
    { product: 'Enterprise Cloud', revenue: 850 },
    { product: 'Analytics Pro', revenue: 720 },
    { product: 'Security Suite', revenue: 680 },
    { product: 'Data Platform', revenue: 590 },
    { product: 'Integration Hub', revenue: 480 },
    { product: 'Mobile SDK', revenue: 420 },
    { product: 'API Gateway', revenue: 380 },
    { product: 'ML Engine', revenue: 340 },
    { product: 'Workflow Automation', revenue: 280 },
    { product: 'Reporting Tools', revenue: 240 },
  ], []);

  return { data };
};
