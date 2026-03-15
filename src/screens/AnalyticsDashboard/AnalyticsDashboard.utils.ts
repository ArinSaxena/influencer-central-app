import { BRANDS_COLORS } from '@/theme/colors';
import { PieChartDataProps } from './AnalyticsDashboard.types';
import { TOGGLE_ANALYTICS_OPTIONS } from '@/types/common';

export const ANALYTICS_DASHBOARD_DATA = [
  { value: 15, label: '15' },
  { value: 30, label: '30' },
  { value: 26, label: '26' },
  { value: 40, label: '40' },
  { value: 17, label: '17' },
  { value: 10, label: '10' },
];

export const TOGGLE_ANALYTICS_OPTIONS_DATA = [
  TOGGLE_ANALYTICS_OPTIONS.ORDER_COUNT,
  TOGGLE_ANALYTICS_OPTIONS.REVENUE,
];

export const PIE_CHART_DATA: PieChartDataProps[] = [
  {
    value: 15,
    text: 'MynTra',
    color: BRANDS_COLORS.MYNTRA,
  },
  {
    value: 30,
    text: 'Amazon',
    color: BRANDS_COLORS.AMAZON,
  },
  {
    value: 26,
    text: 'Ajio',
    color: BRANDS_COLORS.AJIO,
  },
  {
    value: 40,
    text: 'Meesho',
    color: BRANDS_COLORS.MEESHO,
  },
];

export const PIE_CHART_LEGEND_DATA = [
  [
    { brand: 'Amazon', value: '₹111' },
    { brand: 'Myntra', value: '₹111' },
  ],
  [
    { brand: 'Ajio', value: '₹2,121' },
    { brand: 'Meesho', value: '₹111' },
  ],
];
