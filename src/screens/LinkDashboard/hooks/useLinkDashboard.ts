import { ANALYTICS_TYPE } from '@/screens/AnalyticsOverView/AnalyticsOverView.utils';
import { GRANULARITY } from '@/types/api';
import { useMemo, useState } from 'react';
import { DataOption, TOP_PERFORMANCE_TYPE } from '../LinkDashboard.types';
import { useGeographyAnalytics } from './useGeographyAnalytics';
import { useLinkAnalyticsData } from './useLinkAnalyticsData';
import { TOGGLE_ANALYTICS_OPTIONS } from '@/types/common';

export const useLinkDashboard = (analyticsType: ANALYTICS_TYPE) => {
  const [cardActiveStatus, setCardActiveStatus] = useState<{
    firstCardActive: boolean;
    secondCardActive: boolean;
  }>({
    firstCardActive: true,
    secondCardActive: false,
  });

  const [granularity, setGranularity] = useState<GRANULARITY>(GRANULARITY.DAY);
  const [selectedToggleOption, setSelectedToggleOption] = useState<TOGGLE_ANALYTICS_OPTIONS>(
    TOGGLE_ANALYTICS_OPTIONS.CITIES
  );

  const [committedSelection, setCommittedSelection] = useState<{
    granularity: GRANULARITY;
    selectedToggleOption: TOGGLE_ANALYTICS_OPTIONS;
  }>({
    granularity: GRANULARITY.DAY,
    selectedToggleOption: TOGGLE_ANALYTICS_OPTIONS.CITIES,
  });

  const activeTabIndex = useMemo(() => {
    const tabOptions = [GRANULARITY.DAY, GRANULARITY.WEEK, GRANULARITY.MONTH];
    return tabOptions.indexOf(committedSelection.granularity);
  }, [committedSelection.granularity]);

  const {
    geographyData,
    geographyLoading,
    geographyError,
    geographyFetched,
    geographyLegendData,
    refetchGeography,
  } = useGeographyAnalytics(
    committedSelection.granularity,
    true,
    DataOption[committedSelection.selectedToggleOption]
  );

  const { getAreaChartData, isFetching, isFetched, error, refetch, maxValue } =
    useLinkAnalyticsData(committedSelection.granularity);

  const applyFilters = ({
    granularityValue,
    selectedToggleOptionValue,
  }: {
    granularityValue: GRANULARITY;
    selectedToggleOptionValue: TOGGLE_ANALYTICS_OPTIONS;
  }) => {
    setCommittedSelection({
      granularity: granularityValue,
      selectedToggleOption: selectedToggleOptionValue,
    });
  };

  const onTopPerformanceTypeChange = (type: TOGGLE_ANALYTICS_OPTIONS) => {
    setSelectedToggleOption(type);
  };

  return {
    cardActiveStatus,
    setCardActiveStatus,
    granularity,
    setGranularity,
    selectedToggleOption,
    setSelectedToggleOption,
    geographyData,
    geographyLoading,
    geographyError,
    geographyFetched,
    geographyLegendData,
    applyFilters,
    activeTabIndex,
    getAreaChartData,
    maxValue,
  };
};
