import { ActivityIndicator, Dimensions, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { AnalyticsDashboardParams } from '@/navigation/stacks/AnalyticsStack/AnalyticsStack.types';
import { ANALYTICS_COLORS, AuthStackColors } from '@/theme/colors';
import TotalToolTip from './components/TotalToolTip/TotalToolTip';
import { analyticsDashboardStyles as styles } from './AnalyticsDashboard.styles';
import AreaChart from '@/components/charts/AreaChart/AreaChart';
import PieChartComponent from '@/components/charts/PieChart/PieChart';
import PieChartToggle from '@/components/common/PieChartToggle';
import { TOGGLE_ANALYTICS_OPTIONS_DATA } from './AnalyticsDashboard.utils';
import { useAnalyticsDashboard } from './hooks/useAnalyticsDashboard';
import SwitchSelectorComponent from '@/components/common/Switch/Switch';

import { verticalScale } from '@/utils/scaling';
import { GRANULARITY } from '@/types/api';
import { analyticsOverviewSwitchData } from '@/utils/analytics';
import { getFontSize } from '@/utils/fontScaling';
import { TOGGLE_ANALYTICS_OPTIONS } from '@/types/common';
import { getLinkPieChartItemColor } from '../LinkDashboard/LinkDashboard.styles';

const centerLabelComponent = ({ text, primaryText }: { text: string; primaryText: string }) => {
  return (
    <View style={styles.centerLabelComponent}>
      <Text style={styles.primaryText}>{primaryText}</Text>
      <Text style={styles.secondaryText}>{text}</Text>
    </View>
  );
};

const AnalyticsDashboard = ({ navigation, route }: AnalyticsDashboardParams) => {
  const { analyticsType } = route.params;

  const {
    cardActiveStatus,
    setCardActiveStatus,
    granularity,
    setGranularity,
    analyticsData,
    isTotalAnalyticsLoading,
    totalRevenueAnalyticsData,
    totalSales,
    totalItems,
    onCommittedSelectionChange,
    selectedToggleOption,
    setSelectedToggleOption,
    orderCountBrandAnalyticsData,
    totalRevenueBrandAnalyticsData,
    legendDataOrderCount,
    legendDataTotalRevenue,
    selectedIndex,
  } = useAnalyticsDashboard(analyticsType);

  if (isTotalAnalyticsLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE} />
      </View>
    );
  }

  const legendDataToMap =
    selectedToggleOption === TOGGLE_ANALYTICS_OPTIONS.ORDER_COUNT
      ? legendDataOrderCount
      : legendDataTotalRevenue;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.mainContainer}>
        <SwitchSelectorComponent
          options={analyticsOverviewSwitchData}
          onPress={(value) => {
            setGranularity(() => {
              onCommittedSelectionChange({ granularity: value as GRANULARITY });
              return value as GRANULARITY;
            });
          }}
          style={styles.switchStyles}
          buttonColor={AuthStackColors.LOGIN_BUTTON_GRADIENT_ONE}
          height={verticalScale(40)}
          selectedValue={granularity}
          initial={selectedIndex}
        />
        <View style={styles.areaChartContainer}>
          <View style={styles.areaChartHeaderContainer}>
            <TotalToolTip
              percentageChange="+3,4%"
              mainLabel="Total Items"
              value={totalItems?.toString() || '0'}
              timeFrame="from last week"
              isActive={cardActiveStatus.firstCardActive}
              onPress={() => {
                setCardActiveStatus((prev) => ({
                  firstCardActive: !prev.firstCardActive,
                  secondCardActive: !prev.secondCardActive,
                }));
              }}
            />
            <TotalToolTip
              percentageChange="+3,4%"
              mainLabel="Total Sales"
              value={totalSales?.toFixed(2) || '0'}
              timeFrame="from last week"
              isActive={cardActiveStatus.secondCardActive}
              onPress={() => {
                setCardActiveStatus((prev) => ({
                  firstCardActive: !prev.firstCardActive,
                  secondCardActive: !prev.secondCardActive,
                }));
              }}
            />
          </View>
          <AreaChart
            data={cardActiveStatus.firstCardActive ? analyticsData : totalRevenueAnalyticsData}
            startFillColor1={ANALYTICS_COLORS.AREA_CHART_START_FILL_COLOR}
            endFillColor1={ANALYTICS_COLORS.AREA_CHART_END_FILL_COLOR}
            startOpacity1={0.5}
            endOpacity1={0.2}
            verticalLinesColor={ANALYTICS_COLORS.VERTICAL_LINES_COLOR}
            verticalLinesStrokeDashArray={[8, 10]}
            color={ANALYTICS_COLORS.ANALYTICS_CHART_MAIN_LINE_COLOR}
            xAxisColor={'transparent'}
            yAxisColor={'transparent'}
            yAxisTextStyle={{
              color: ANALYTICS_COLORS.Y_AXIS_FONT_COLOR,
            }}
            formatYLabel={(value) => {
              return Number(value).toFixed(0);
            }}
            endSpacing={100}
            xAxisLabelTextStyle={{
              fontSize: getFontSize(12),
            }}
            noOfSections={analyticsData.length}
            width={Dimensions.get('window').width * 0.75}
            adjustToWidth={true}
            disableScroll
            showVerticalLines
            hideRules
            hideDataPoints
          />
        </View>
        <View style={styles.pieChartContainer}>
          <PieChartToggle
            title="Brands Performance"
            selectedType={selectedToggleOption}
            onTypeChange={(type) => {
              setSelectedToggleOption(type);
            }}
            options={TOGGLE_ANALYTICS_OPTIONS_DATA}
          />
          <PieChartComponent
            data={
              selectedToggleOption === TOGGLE_ANALYTICS_OPTIONS.ORDER_COUNT
                ? orderCountBrandAnalyticsData
                : totalRevenueBrandAnalyticsData
            }
            //radius controls the size of the pie chart
            radius={90}
            //innerRadius controls the size of the donut hole
            innerRadius={80}
            strokeColor="black"
            centerLabelComponent={() =>
              centerLabelComponent({ text: 'Hello', primaryText: '$ 9445' })
            }
            donut
          />
          <View style={styles.pieChartLegendContainer}>
            <View style={[styles.pieChartLegendRow]}>
              {legendDataToMap.slice(0, 2).map((item, index) => (
                <View key={item.brand} style={styles.pieChartItem}>
                  <View
                    style={[
                      styles.pieChartItemColor,
                      {
                        backgroundColor: getLinkPieChartItemColor(index),
                      },
                    ]}
                  ></View>
                  <View style={styles.pieChartItemContent}>
                    <Text style={styles.pieChartItemText}>{item.brand}</Text>
                    <Text style={styles.pieChartItemValue}>{item.value.toFixed(0)}</Text>
                  </View>
                </View>
              ))}
            </View>
            <View style={[styles.pieChartLegendRow]}>
              {legendDataToMap.slice(2, 4).map((item, index) => (
                <View key={item.brand} style={styles.pieChartItem}>
                  <View
                    style={[
                      styles.pieChartItemColor,
                      { backgroundColor: getLinkPieChartItemColor(index) },
                    ]}
                  ></View>
                  <View style={styles.pieChartItemContent}>
                    <Text style={styles.pieChartItemText}>{item.brand}</Text>
                    <Text style={styles.pieChartItemValue}>{item.value.toFixed(0)}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AnalyticsDashboard;
