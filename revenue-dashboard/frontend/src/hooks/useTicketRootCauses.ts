import { useMemo } from 'react';

// Based on real support data from Cases.xlsx
export const useTicketRootCauses = () => {
  const data = useMemo(() => [
    { name: 'Question', value: 1181 },
    { name: 'Access', value: 167 },
    { name: 'Incident', value: 132 },
    { name: 'Application Feature', value: 38 },
    { name: 'Internal Task', value: 2 },
  ], []);
  return { data };
};
