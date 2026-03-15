import { useTotalAnalytics } from '@/hooks/useTotalAnalytics';
import { formatDateToMonthDay, calculateTotalValue } from '@/utils/analytics';
import { ANALYSIS_TYPE, AnalyticsResponse, GRANULARITY } from '@/types/api';
import { useCallback, useMemo } from 'react';
import { formatMonthlyDate, formatWeeklyDate } from '@/types/common';
import { useFocusEffect } from '@react-navigation/native';

export const useSalesAnalytics = (granularityType: GRANULARITY) => {
  const {
    data: totalAnalyticsData,
    refetch: refetchTotal,
    isPending,
  } = useTotalAnalytics<AnalyticsResponse>(
    {
      analysisType: ANALYSIS_TYPE.GRANULAR,
      granularity: granularityType,
      startDate: '2024-12-01',
      endDate: '2025-02-28',
      userName: 'anubhav_test',
    },
    granularityType,
    'getTotalAnalytics_Dashboard'
  );
  const formatLabel = (timePeriod: string) => {
    if (granularityType === GRANULARITY.DAY) return formatDateToMonthDay(timePeriod);
    if (granularityType === GRANULARITY.WEEK) return formatWeeklyDate(timePeriod);
    return formatMonthlyDate(timePeriod);
  };

  const analyticsData = useMemo(() => {
    if (!totalAnalyticsData?.data.data) return [];

    return totalAnalyticsData?.data?.data.map(
      (item: { time_period: string; order_count: number; total_revenue: number }) => ({
        value: item.order_count,
        label: formatLabel(item.time_period),
      })
    );
  }, [totalAnalyticsData, granularityType]);

  const totalRevenueAnalyticsData = useMemo(() => {
    if (!totalAnalyticsData?.data.data) return [];

    return totalAnalyticsData?.data?.data.map(
      (item: { time_period: string; order_count: number; total_revenue: number }) => ({
        value: Number(item.total_revenue.toFixed(0)),
        label: formatLabel(item.time_period),
      })
    );
  }, [totalAnalyticsData, granularityType]);

  const totalSales = useMemo(() => {
    return calculateTotalValue(totalAnalyticsData?.data?.data, 'total_revenue');
  }, [totalAnalyticsData]);

  const totalItems = useMemo(() => {
    return calculateTotalValue(totalAnalyticsData?.data?.data, 'order_count');
  }, [totalAnalyticsData]);

  useFocusEffect(
    useCallback(() => {
      refetchTotal();
    }, [refetchTotal])
  );

  return {
    refetchTotal,
    analyticsData,
    isTotalAnalyticsLoading: isPending,
    totalRevenueAnalyticsData,
    totalSales,
    totalItems,
  };
};
