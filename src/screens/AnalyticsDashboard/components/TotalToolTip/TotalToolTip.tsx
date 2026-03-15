import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import { TotalToolTipStyles, getTotalToolTipDynamicStyles } from './TotalToolTip.styles';
import { TotalToolTipProps } from './TotalToolTip.type';

const TotalToolTip: React.FC<TotalToolTipProps> = ({
  mainLabel = 'Total sales',
  value = '15.8k',
  percentageChange = '+3,4%',
  timeFrame = 'from last week',
  isActive = true,
  onPress,
}) => {
  const dynamicStyles = getTotalToolTipDynamicStyles(isActive);

  return (
    <TouchableOpacity style={TotalToolTipStyles.container} onPress={onPress}>
      {/* Main content area */}
      <View style={[TotalToolTipStyles.topSection, dynamicStyles.topSection]}>
        <View style={TotalToolTipStyles.leftSide}>
          <View style={TotalToolTipStyles.labelContainer}>
            <Text style={[TotalToolTipStyles.labelText, dynamicStyles.labelText]}>{mainLabel}</Text>
          </View>
          <Text style={[TotalToolTipStyles.valueText, dynamicStyles.valueText]}>{value}</Text>
          <View style={TotalToolTipStyles.changeContainer}>
            <Text style={[TotalToolTipStyles.percentageText, dynamicStyles.percentageText]}>
              {percentageChange}
            </Text>
            <Text style={[TotalToolTipStyles.timeFrameText, dynamicStyles.timeFrameText]}>
              {timeFrame}
            </Text>
          </View>
        </View>
      </View>

      {isActive && (
        <View style={TotalToolTipStyles.arrowContainer}>
          <View style={[TotalToolTipStyles.arrow, dynamicStyles.arrow]} />
        </View>
      )}
    </TouchableOpacity>
  );
};

export default TotalToolTip;
