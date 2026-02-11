import { useMemo } from 'react';

export const useProductsInBU = () => {
  const data = useMemo(() => [
    { product: 'Enterprise Cloud', revenue: 850, category: 'Cloud' },
    { product: 'Analytics Pro', revenue: 720, category: 'Analytics' },
    { product: 'Security Suite', revenue: 680, category: 'Security' },
    { product: 'Data Platform', revenue: 590, category: 'Platform' },
    { product: 'Integration Hub', revenue: 480, category: 'Integration' },
    { product: 'Mobile SDK', revenue: 420, category: 'Mobile' },
    { product: 'API Gateway', revenue: 380, category: 'Infrastructure' },
    { product: 'ML Engine', revenue: 340, category: 'AI/ML' },
  ], []);

  return { data };
};
