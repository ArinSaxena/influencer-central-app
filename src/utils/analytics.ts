import { SwitchOption } from '@/components/common/Switch/Switch.types';
import { PieChartDataProps } from '@/screens/AnalyticsDashboard/AnalyticsDashboard.types';

export const analyticsOverviewSwitchData: SwitchOption[] = [
  { label: 'Daily', value: 'day', accessibilityLabel: 'daily-switch', testID: 'daily-switch' },
  {
    label: 'Weekly',
    value: 'week',
    accessibilityLabel: 'weekly-switch',
    testID: 'weekly-switch',
  },
  {
    label: 'Monthly',
    value: 'month',
    accessibilityLabel: 'monthly-switch',
    testID: 'monthly-switch',
  },
];

// Generic interface for analytics data items
interface AnalyticsDataItem {
  [key: string]: string | number | undefined;
  order_count?: number;
  count?: number;
}

// Legend item interface
export interface LegendItem {
  brand: string;
  value: number;
  subIndex: number;
}

/**
 * Creates simplified legend data structure - single array with top N + Others logic
 * @param data - Array of analytics data items
 * @param valueKey - Key for the numeric value
 * @param labelKey - Key for the label text
 * @param topN - Number of top items to show individually (default: 3)
 * @returns Array of legend items with consistent structure
 */
export const createLegendData = <T extends AnalyticsDataItem>(
  data: T[] | undefined,
  valueKey: keyof T,
  labelKey: string,
  topN: number = 3
): LegendItem[] => {
  if (!data || data.length === 0) return [];

  const sortedData = [...data].sort((a, b) => (b[valueKey] as number) - (a[valueKey] as number));

  if (sortedData.length >= topN + 1) {
    const topItems = sortedData.slice(0, topN);
    const othersItems = sortedData.slice(topN);
    const othersValue = othersItems.reduce((sum, item) => sum + (item[valueKey] as number), 0);

    const legendItems = topItems.map((item, index) => ({
      brand: item[labelKey] as string,
      value: item[valueKey] as number,
      subIndex: index,
    }));

    legendItems.push({
      brand: 'Others',
      value: othersValue,
      subIndex: topN,
    });

    return legendItems;
  } else {
    return sortedData.map((item, index) => ({
      brand: item[labelKey] as string,
      value: item[valueKey] as number,
      subIndex: index,
    }));
  }
};

/**
 * Prepares pie chart data from analytics data with support for "Others" grouping
 * @param rawData - Array of analytics data items
 * @param valueKey - Key for the numeric value (e.g., 'order_count', 'count')
 * @param labelKey - Key for the label text (e.g., 'brand', 'city')
 * @param getColor - Function to get color for each item
 * @param topN - Number of top items to show individually (default: 3)
 * @returns Array of pie chart data items
 */
export const prepareAnalyticsPieData = <T extends AnalyticsDataItem>(
  rawData: T[] | undefined,
  valueKey: keyof T,
  labelKey: keyof T,
  getColor: (index: number) => string,
  topN: number = 3
): PieChartDataProps[] => {
  if (!rawData || rawData.length === 0) {
    return [];
  }

  // Filter out items with invalid values
  const validData = rawData.filter(
    (item) => item && typeof item[valueKey] === 'number' && !isNaN(item[valueKey] as number)
  );

  if (validData.length === 0) {
    return [];
  }

  // Sort by value in descending order
  const sortedData = [...validData].sort(
    (a, b) => (b[valueKey] as number) - (a[valueKey] as number)
  );

  let data: PieChartDataProps[] = [];

  if (sortedData.length >= topN + 1) {
    // Show top N items and group the rest as "Others"
    const topItems = sortedData.slice(0, topN);
    const othersItems = sortedData.slice(topN);

    // Calculate sum of "Others" items
    const othersValue = othersItems.reduce((sum, item) => sum + (item[valueKey] as number), 0);

    // Create data for top items
    data = topItems.map((item, index) => ({
      value: item[valueKey] as number,
      text: item[labelKey] as string,
      color: getColor(index),
    }));

    // Add "Others" item if there are remaining items
    if (othersValue > 0) {
      data.push({
        value: othersValue,
        text: 'Others',
        color: getColor(topN),
      });
    }
  } else {
    // Show all items individually
    data = sortedData.map((item, index) => ({
      value: item[valueKey] as number,
      text: item[labelKey] as string,
      color: getColor(index),
    }));
  }

  return data;
};

/**
 * Prepares brand analytics data specifically for pie charts
 * @param operation - Which value to use ('order_count' or 'total_revenue')
 * @param brandData - Array of brand analytics data
 * @param getColor - Function to get color for each item
 * @returns Array of pie chart data items
 */
export const prepareBrandAnalyticsData = (
  operation: 'order_count' | 'total_revenue',
  brandData: { brand: string; order_count: number; total_revenue: number }[] | undefined,
  getColor: (index: number) => string
): PieChartDataProps[] => {
  return prepareAnalyticsPieData(brandData, operation, 'brand', getColor, 3);
};

/**
 * Formats a date string to "Month Day" format (e.g., "Dec 15")
 * @param dateString - Date string to format
 * @returns Formatted date string
 */
export const formatDateToMonthDay = (dateString: string): string => {
  const date = new Date(dateString);
  const month = date.toLocaleString('en-US', { month: 'short' });
  const day = date.getDate();
  return `${month} ${day}`;
};

/**
 * Calculates total value from an array of analytics data items
 * @param data - Array of analytics data items
 * @param valueKey - Key for the numeric value
 * @returns Total value
 */
export const calculateTotalValue = <T extends AnalyticsDataItem>(
  data: T[] | undefined,
  valueKey: keyof T
): number => {
  if (!data || data.length === 0) {
    return 0;
  }

  return data.reduce((sum, item) => {
    const value = item[valueKey];
    return sum + (typeof value === 'number' && !isNaN(value) ? value : 0);
  }, 0);
};
