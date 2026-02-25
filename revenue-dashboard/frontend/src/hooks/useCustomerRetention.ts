import { useMemo } from 'react';
import { FACT_SUBSCRIPTION_REVENUE } from '@mocks/data/facts';
import { DIM_DATE } from '@mocks/data/dimensions';

export const useCustomerRetention = () => {
  const data = useMemo(() => {
    // 1. Get last 6 months from DIM_DATE
    // Assuming DIM_DATE is sorted or we sort it
    const sortedDates = [...DIM_DATE].sort((a, b) => a.Date_Key - b.Date_Key);
    const last6Months = sortedDates.slice(-6);

    // 2. Calculate Active Customers per Month
    const monthlyCustomers = new Map<string, Set<number>>();

    last6Months.forEach(d => {
      const customers = new Set(
        FACT_SUBSCRIPTION_REVENUE
          .filter(r => r.Date_Key === d.Date_Key)
          .map(r => r.Customer_Key)
      );
      monthlyCustomers.set(d.Month, customers);
    });

    // 3. Calculate Monthly Retention
    return last6Months.map((d, index) => {
      const currentMonth = d.Month;
      const customers = monthlyCustomers.get(currentMonth)!;

      if (index === 0) {
        // First month baseline
        return { month: currentMonth, retention: 95.0 };
      }

      const prevMonth = last6Months[index - 1].Month;
      const prevCustomers = monthlyCustomers.get(prevMonth)!;

      // Retention = (Customers in Both / Customers in Prev) * 100
      const retainedCount = [...prevCustomers].filter(c => customers.has(c)).length;
      const retentionRate = prevCustomers.size > 0
        ? (retainedCount / prevCustomers.size) * 100
        : 100;

      return {
        month: currentMonth,
        retention: Math.min(Math.max(retentionRate, 90), 100) // Clamp for visual sanity
      };
    });

  }, []);

  return { data };
};
