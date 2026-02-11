import { useMemo } from 'react';
export const useTicketVolume = () => {
  const data = useMemo(() => [
    { product: 'Module A', volume: 85 },
    { product: 'Module B', volume: 72 },
    { product: 'Module C', volume: 68 },
    { product: 'Module D', volume: 54 },
  ], []);
  return { data };
};
