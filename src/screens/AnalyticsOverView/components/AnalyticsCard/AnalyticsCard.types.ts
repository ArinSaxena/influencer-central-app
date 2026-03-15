export interface AnalyticsCardProps {
  title: string;
  value: string | number;
  percentageChange: string;
  comparisonText: string;
  onPress: () => void;
  isPositive?: boolean;
}
