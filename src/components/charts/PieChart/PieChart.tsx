import React from 'react';
import { PieChart } from 'react-native-gifted-charts';
import { PieChartComponentProps } from './PieChart.types';

const PieChartComponent = ({ ...props }: PieChartComponentProps) => {
  return <PieChart {...props} />;
};

export default PieChartComponent;
