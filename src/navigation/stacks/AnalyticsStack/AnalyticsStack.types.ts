import { ANALYTICS_TYPE } from '@/screens/AnalyticsOverView/AnalyticsOverView.utils';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type AnalysisStackParamList = {
  AnalyticsOverview: undefined;
  AnalyticsDashboard: {
    analyticsType: ANALYTICS_TYPE;
  };
  LinkDashboard: {
    analyticsType: ANALYTICS_TYPE;
  };
};

//should be always a type
export type AnalyticsOverviewParams = NativeStackScreenProps<
  AnalysisStackParamList,
  'AnalyticsOverview'
>;

export type AnalyticsDashboardParams = NativeStackScreenProps<
  AnalysisStackParamList,
  'AnalyticsDashboard'
>;

export type LinkDashboardParams = NativeStackScreenProps<AnalysisStackParamList, 'LinkDashboard'>;
