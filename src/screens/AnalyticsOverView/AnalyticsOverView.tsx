import { View, Text} from 'react-native';
import React from 'react';
import { analyticsOverviewStyles as styles } from './AnalyticsOverView.styles';
import AnalyticsCard from './components/AnalyticsCard/AnalyticsCard';
import { useAnalyticsOverView } from './hooks/useAnalyticsOverView';
import SwitchSelectorComponent from '@/components/common/Switch/Switch';
import { ANALYTICS_TYPE } from './AnalyticsOverView.utils';
import { verticalScale } from '@/utils/scaling';
import { GRANULARITY } from '@/types/api';
import { AuthStackColors } from '@/theme/colors';
import { AnalyticsOverviewParams } from '@/navigation/stacks/AnalyticsStack/AnalyticsStack.types';
import { analyticsOverviewSwitchData } from '@/utils/analytics';
import { SafeAreaView } from 'react-native-safe-area-context';

const AnalyticsOverView = ({ route, navigation }: AnalyticsOverviewParams) => {
  const handleCardPress = (metric: string) => {
    console.log(`${metric} card pressed`);
  };

  const { totalAnalyticsData, totalLinkCount, granularity, setGranularity, onAnalyticsCardPress } =
    useAnalyticsOverView({
      navigation,
      route,
    });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContainer}>
        <Text style={styles.headerTitle}>Analytics Overview</Text>

        <SwitchSelectorComponent
          options={analyticsOverviewSwitchData}
          onPress={(value) => {
            setGranularity(value as GRANULARITY);
          }}
          style={styles.switchStyles}
          buttonColor={AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE}
          height={verticalScale(40)}
          selectedValue={granularity}
          initial={0}
        />

        <View style={styles.cardContainer}>
          <AnalyticsCard
            title="Total Orders"
            value={totalAnalyticsData?.order_count || 0}
            percentageChange="+10.5%"
            comparisonText="from last month"
            onPress={() => onAnalyticsCardPress(ANALYTICS_TYPE.TOTAL_ANALYTICS)}
            isPositive={true}
          />

          <AnalyticsCard
            title="Total Revenue"
            value={totalAnalyticsData?.total_revenue.toFixed(2) || 0}
            percentageChange="+5.2%"
            comparisonText="from last month"
            onPress={() => onAnalyticsCardPress(ANALYTICS_TYPE.TOTAL_ANALYTICS)}
            isPositive={true}
          />

          <AnalyticsCard
            title="Total Links"
            value={totalLinkCount}
            percentageChange="-2.1%"
            comparisonText="from last month"
            onPress={() => onAnalyticsCardPress(ANALYTICS_TYPE.LINK_ANALYTICS)}
            isPositive={false}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default AnalyticsOverView;
