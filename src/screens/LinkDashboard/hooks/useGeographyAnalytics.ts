import { useMemo } from 'react';
import { ANALYSIS_TYPE_LINK, GRANULARITY } from '@/types/api';
import { useLinkAnalytics } from '@/hooks/useLinkAnalytics';
import { preparePieData } from '../LinkDashboard.utils';
import { createLegendData } from '@/utils/analytics';

export const useGeographyAnalytics = (
  selectedGranularity: GRANULARITY,
  enabled: boolean = true,
  geographyType: 'city' | 'state'
) => {
  const {
    data: geographyAnalytics,
    isFetching,
    isFetched,
    error,
    refetch,
  } = useLinkAnalytics<{ data: { city: string; count: number }[]; message: string }>(
    {
      analyticsType: geographyType === 'city' ? ANALYSIS_TYPE_LINK.CITY : ANALYSIS_TYPE_LINK.STATE,
      startDate: '2024-12-01',
      endDate: '2025-02-28',
      granularity: selectedGranularity,
      userName: 'vishu_jindal',
      limit: 10,
    },
    selectedGranularity,
    enabled,
    geographyType === 'city' ? 'cityAnalytics' : 'stateAnalytics'
  );

  const geographyData = useMemo((): { value: number; text: string; color: string }[] => {
    if (!isFetched || !geographyAnalytics?.data?.data) {
      console.log('Geography data not ready:', { isFetched, data: geographyAnalytics?.data?.data });
      return [];
    }

    const rawData = geographyAnalytics?.data?.data;
    if (!Array.isArray(rawData) || rawData.length === 0) {
      console.log('Raw data is not valid array:', rawData);
      return [];
    }

    const processedData = preparePieData(rawData, geographyType);
    return processedData;
  }, [isFetched, geographyAnalytics, geographyType]);

  const legendData = useMemo(() => {
    return createLegendData(geographyAnalytics?.data?.data, 'count', geographyType as string);
  }, [geographyAnalytics, geographyType]);

  const finalGeographyData = geographyData || [];
  const finalLegendData = legendData || [];

  return {
    geographyData: finalGeographyData,
    geographyLoading: isFetching,
    geographyError: geographyAnalytics?.data?.message || error,
    geographyFetched: isFetched,
    geographyLegendData: finalLegendData,
    refetchGeography: refetch,
  };
};
