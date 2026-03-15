import { TOGGLE_ANALYTICS_OPTIONS } from '@/types/common';

export interface PieChartToggleProps {
  selectedType: TOGGLE_ANALYTICS_OPTIONS;
  onTypeChange: (type: TOGGLE_ANALYTICS_OPTIONS) => void;
  options: TOGGLE_ANALYTICS_OPTIONS[];
  title?: string;
}
