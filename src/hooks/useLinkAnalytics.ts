import { getLinkAnalytics } from '@/api/analytics/getLinkAnalytics';
import { LinkAnalytics} from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useLinkAnalytics = <T>(
  data: LinkAnalytics,
  variable: string,
  enabled: boolean = true,
  queryKeyVal: string = 'linkAnalytics'
) => {
  const queryKey = [queryKeyVal, variable];

  return useQuery({
    queryKey: queryKey,
    queryFn: () => getLinkAnalytics<T>(data),
    throwOnError: true,
    retry: 2,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    enabled,
  });
};
