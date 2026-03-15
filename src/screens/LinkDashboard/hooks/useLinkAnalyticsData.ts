import { useLinkAnalytics } from '@/hooks/useLinkAnalytics';
import { ANALYSIS_TYPE_LINK, GRANULARITY } from '@/types/api';
import { useMemo } from 'react';
import {
  CombinedDataResponse,
  DailyDataResponse,
  MonthlyDataResponse,
  WeeklyDataResponse,
} from '../LinkDashboard.types';
import { formatDateToMonthDay } from '@/utils/analytics';
import { formatMonthlyDate, formatWeeklyDate } from '@/types/common';
import { formatMonthlyData } from '../LinkDashboard.utils';

export const useLinkAnalyticsData = (granularityType: GRANULARITY) => {
  const {
    data: linkAnalyticsData,
    isFetching,
    isFetched,
    error,
    refetch,
  } = useLinkAnalytics<CombinedDataResponse>(
    {
      analyticsType: ANALYSIS_TYPE_LINK.TOTAL,
      startDate: '2025-01-01',
      endDate: '2025-02-28',
      granularity: granularityType,
      userName: 'vishu_jindal',
      limit: 5,
    },
    granularityType,
    true,
    'linkAnalyticsLineChart'
  );

  const maxValue = useMemo(() => {
    if (!linkAnalyticsData?.data.data) return 0;
    return Math.max(...linkAnalyticsData.data.data.map((item) => item.count));
  }, [linkAnalyticsData]);

  const getAreaChartData = useMemo(() => {
    if (!linkAnalyticsData?.data.data) return [];

    if (granularityType === GRANULARITY.DAY) {
      const items = (linkAnalyticsData.data.data ?? []) as DailyDataResponse[];
      return items.map((item) => {
        return {
          value: item.count,
          label: formatDateToMonthDay(item.day),
        };
      });
    } else if (granularityType === GRANULARITY.WEEK) {
      const items = (linkAnalyticsData.data.data ?? []) as WeeklyDataResponse[];
      return items.map((item) => {
        return {
          value: item.count,
          label: formatWeeklyDate(item.week.toString()),
        };
      });
    } else {
      const items = (linkAnalyticsData.data.data ?? []) as MonthlyDataResponse[];
      return items.map((item) => {
        return {
          value: item.count,
          label: formatMonthlyData(item.year, item.month),
        };
      });
    }
  }, [linkAnalyticsData, granularityType]);

  return {
    getAreaChartData,
    isFetching,
    isFetched,
    error,
    refetch,
    maxValue,
  };
};
