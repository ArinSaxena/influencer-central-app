import { ANALYTICS_TYPE } from '@/screens/AnalyticsOverView/AnalyticsOverView.utils';
import { GRANULARITY } from '@/types/api';
import { useMemo, useState } from 'react';
import { useSalesAnalytics } from './useSalesAnalytics';
import { useBrandAnalytics } from './useBrandAnalytics';
import { TOGGLE_ANALYTICS_OPTIONS } from '@/types/common';

export const useAnalyticsDashboard = (analyticsType: ANALYTICS_TYPE) => {
  const [cardActiveStatus, setCardActiveStatus] = useState<{
    firstCardActive: boolean;
    secondCardActive: boolean;
  }>({
    firstCardActive: true,
    secondCardActive: false,
  });
  const [committedSelection, setCommittedSelection] = useState<{
    granularity: GRANULARITY;
  }>({
    granularity: GRANULARITY.DAY,
  });

  const [selectedToggleOption, setSelectedToggleOption] = useState<TOGGLE_ANALYTICS_OPTIONS>(
    TOGGLE_ANALYTICS_OPTIONS.ORDER_COUNT
  );

  const [granularity, setGranularity] = useState<GRANULARITY>(committedSelection.granularity);

  const {
    isTotalAnalyticsLoading,
    analyticsData,
    totalRevenueAnalyticsData,
    totalSales,
    totalItems,
  } = useSalesAnalytics(granularity);

  const {
    orderCountBrandAnalyticsData,
    totalRevenueBrandAnalyticsData,
    refetchBrand,
    legendDataOrderCount,
    legendDataTotalRevenue,
  } = useBrandAnalytics(committedSelection.granularity);

  const onCommittedSelectionChange = (selection: { granularity: GRANULARITY }) => {
    setCommittedSelection(selection);
  };

  const selectedIndex = useMemo(() => {
    return [GRANULARITY.DAY, GRANULARITY.WEEK, GRANULARITY.MONTH].indexOf(granularity);
  }, [granularity]);

  return {
    cardActiveStatus,
    setCardActiveStatus,
    granularity,
    setGranularity,
    analyticsData,
    isTotalAnalyticsLoading,
    totalRevenueAnalyticsData,
    totalSales,
    totalItems,
    onCommittedSelectionChange,
    selectedToggleOption,
    setSelectedToggleOption,
    orderCountBrandAnalyticsData,
    totalRevenueBrandAnalyticsData,
    legendDataOrderCount,
    legendDataTotalRevenue,
    selectedIndex,
  };
};
