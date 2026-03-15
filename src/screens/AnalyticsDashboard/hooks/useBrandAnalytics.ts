import { useTotalAnalytics } from '@/hooks/useTotalAnalytics';
import { ANALYSIS_TYPE, BrandAnalyticsResponse, GRANULARITY } from '@/types/api';
import { useMemo } from 'react';
import { getLinkPieChartItemColor } from '@/screens/LinkDashboard/LinkDashboard.styles';
import { prepareBrandAnalyticsData, createLegendData } from '@/utils/analytics';

export const useBrandAnalytics = (granularityType: GRANULARITY) => {
  const { data: brandAnalyticsDataFromApi, refetch: refetchBrand } =
    useTotalAnalytics<BrandAnalyticsResponse>(
      {
        analysisType: ANALYSIS_TYPE.BRAND,
        granularity: granularityType,
        startDate: '2024-12-01',
        endDate: '2025-02-28',
        userName: 'anubhav_test',
      },
      granularityType,
      'brand_analytics'
    );

  const orderCountBrandAnalyticsData = useMemo(() => {
    return prepareBrandAnalyticsData(
      'order_count',
      brandAnalyticsDataFromApi?.data?.data,
      getLinkPieChartItemColor
    );
  }, [brandAnalyticsDataFromApi]);

  const totalRevenueBrandAnalyticsData = useMemo(() => {
    return prepareBrandAnalyticsData(
      'total_revenue',
      brandAnalyticsDataFromApi?.data?.data,
      getLinkPieChartItemColor
    );
  }, [brandAnalyticsDataFromApi]);

  const legendDataOrderCount = useMemo(
    () => createLegendData(brandAnalyticsDataFromApi?.data?.data, 'order_count', 'brand'),
    [brandAnalyticsDataFromApi]
  );

  const legendDataTotalRevenue = useMemo(
    () => createLegendData(brandAnalyticsDataFromApi?.data?.data, 'total_revenue', 'brand'),
    [brandAnalyticsDataFromApi]
  );

  return {
    refetchBrand,
    orderCountBrandAnalyticsData,
    totalRevenueBrandAnalyticsData,
    legendDataOrderCount,
    legendDataTotalRevenue,
  };
};
