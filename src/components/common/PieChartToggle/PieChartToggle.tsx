import React from 'react';
import { View, Text } from 'react-native';
import AppButton from '@/components/ui/AppButton/AppButton';
import { pieChartToggleStyles as styles } from './PieChartToggle.styles';
import { PieChartToggleProps } from './PieChartToggle.types';

const PieChartToggle: React.FC<PieChartToggleProps> = ({
  selectedType,
  onTypeChange,
  title = 'Top Performance',
  options,
}) => {
  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}

      <View style={styles.buttonContainer}>
        <AppButton
          title={options[0]}
          style={[styles.button, selectedType === options[0] && styles.activeButton]}
          onPress={() => onTypeChange(options[0])}
        />
        <AppButton
          title={options[1]}
          style={[styles.button, selectedType === options[1] && styles.activeButton]}
          onPress={() => onTypeChange(options[1])}
        />
      </View>
    </View>
  );
};

export default PieChartToggle;
