import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './AnalyticsCard.styles';
import { AnalyticsCardProps } from './AnalyticsCard.types';
import AppImage from '@/components/ui/AppImage';
import { IMAGES } from '@/assets';

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
  title,
  value,
  percentageChange,
  comparisonText,
  onPress,
  isPositive = true,
}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.topRow}>
        <View style={styles.leftContent}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.value}>{value}</Text>
        </View>
        <View style={styles.arrowIcon}>
          <AppImage source={IMAGES.analyticsOverview.arrowUpIcon} style={styles.arrowIcon} />
        </View>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.percentageContainer}>
          <Text style={styles.percentageChange}>{percentageChange}</Text>
        </View>
        <Text style={styles.comparisonText}>{comparisonText}</Text>
      </View>
    </TouchableOpacity>
  );
};

export default AnalyticsCard;
