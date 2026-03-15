import React from 'react';
import { LineChart } from 'react-native-gifted-charts';
import { AreaChartProps } from './AreaChart.types';

const AreaChart = ({ ...props }: AreaChartProps) => {
  return <LineChart areaChart {...props} />;
};

export default AreaChart;
