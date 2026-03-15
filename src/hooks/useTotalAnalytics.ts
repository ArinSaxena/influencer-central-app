import { getUserAnalyticsData } from '@/api/analytics/getUserAnalytics';
import { TotalAnalytics } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useTotalAnalytics = <T>(
  data: TotalAnalytics,
  variable: string,
  analyticsKey: string = 'getTotalAnalytics'
) => {
  return useQuery({
    queryKey: [analyticsKey, variable],
    queryFn: () => {
      return getUserAnalyticsData<T>(data);
    },
  });
};
