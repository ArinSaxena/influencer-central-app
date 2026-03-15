import { TOGGLE_ANALYTICS_OPTIONS } from '@/types/common';
import { getLinkPieChartItemColor } from './LinkDashboard.styles';
import { PieDataItem } from './LinkDashboard.types';
import { prepareAnalyticsPieData, formatDateToMonthDay } from '@/utils/analytics';
import dayjs from 'dayjs';

export const LINK_PIE_CHART_LEGEND_DATA = [
  [
    { brand: 'New Delhi', value: '111', subIndex: 0 },
    { brand: 'Mumbai', value: '₹111', subIndex: 1 },
  ],
  [
    { brand: 'Bengaluru', value: '₹2,121', subIndex: 2 },
    { brand: 'Chennai', value: '₹111', subIndex: 3 },
  ],
];

interface RawItem {
  [key: string]: string | number;
  count: number;
}

export const preparePieData = (
  rawData: RawItem[] | undefined,
  labelKey: string,
  topN: number = 3
): PieDataItem[] => {
  return prepareAnalyticsPieData(rawData, 'count', labelKey, getLinkPieChartItemColor, topN);
};

export const LINK_TOGGLE_ANALYTICS_OPTIONS_DATA = [
  TOGGLE_ANALYTICS_OPTIONS.CITIES,
  TOGGLE_ANALYTICS_OPTIONS.STATES,
];

export const formatMonthlyData = (year: number, month: number) => {
  const yearCurrent = year.toString().slice(-2);
  const monthCurrent = dayjs(month).format('MMM');

  return `${monthCurrent} ${yearCurrent}`;
};
