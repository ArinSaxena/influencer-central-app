import { useLinkAnalytics } from '@/hooks/useLinkAnalytics';
import { useTotalAnalytics } from '@/hooks/useTotalAnalytics';
import { ANALYSIS_TYPE, ANALYSIS_TYPE_LINK, AnalyticsResponse, GRANULARITY } from '@/types/api';
import { useCallback, useMemo, useState } from 'react';
import { ANALYTICS_TYPE } from '../AnalyticsOverView.utils';
import { AnalyticsOverviewParams } from '@/navigation/stacks/AnalyticsStack/AnalyticsStack.types';
import { useFocusEffect } from '@react-navigation/native';
import { calculateTotalValue } from '@/utils/analytics';

export const useAnalyticsOverView = ({ navigation, route }: AnalyticsOverviewParams) => {
  const [granularity, setGranularity] = useState<GRANULARITY>(GRANULARITY.DAY);
  const { data: totalAnalyticsData, refetch: refetchTotal } = useTotalAnalytics<AnalyticsResponse>(
    {
      analysisType: ANALYSIS_TYPE.GRANULAR,
      granularity: granularity,
      startDate: '2024-12-01',
      endDate: '2025-02-28',
      userName: 'anubhav_test',
    },
    granularity
  );

  console.log('inside overview');

  const { data: linkAnalyticsData, refetch: refetchLink } = useLinkAnalytics<{
    data: { count: number }[];
    message: string;
  }>(
    {
      analyticsType: ANALYSIS_TYPE_LINK.TOTAL,
      startDate: '2024-12-01',
      endDate: '2025-02-28',
      granularity: granularity,
      userName: 'vishu_jindal',
      limit: 10,
    },
    granularity,
    true,
    'linkAnalyticsOverview'
  );

  const analyticsData = useMemo(() => {
    const data = totalAnalyticsData?.data?.data;
    if (!data) return { totalRevenue: 0, totalOrderCount: 0 };

    return {
      totalRevenue: calculateTotalValue(data, 'total_revenue'),
      totalOrderCount: calculateTotalValue(data, 'order_count'),
    };
  }, [totalAnalyticsData]);

  const totalLinkCount = useMemo(() => {
    const data = linkAnalyticsData?.data?.data;
    if (!data) return 0;
    return calculateTotalValue(data, 'count');
  }, [linkAnalyticsData]);

  //we have two main analytics link analytics and total analytics
  const onAnalyticsCardPress = (metric: ANALYTICS_TYPE) => {
    if (metric === ANALYTICS_TYPE.LINK_ANALYTICS) {
      navigation.navigate('LinkDashboard', { analyticsType: metric });
    } else {
      navigation.navigate('AnalyticsDashboard', { analyticsType: metric });
    }
  };

  useFocusEffect(
    useCallback(() => {
      refetchTotal();
      refetchLink();
      return () => {
        setGranularity(GRANULARITY.DAY);
      };
    }, [refetchTotal, refetchLink])
  );

  return {
    totalAnalyticsData: {
      total_revenue: analyticsData?.totalRevenue,
      order_count: analyticsData?.totalOrderCount,
    },
    totalLinkCount,
    granularity,
    setGranularity,
    onAnalyticsCardPress,
  };
};
