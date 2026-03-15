import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AnalysisStackParamList } from './AnalyticsStack.types';
import AnalyticsOverView from '@/screens/AnalyticsOverView';
import AnalyticsDashboard from '@/screens/AnalyticsDashboard';
import LinkDashboard from '@/screens/LinkDashboard';

const Stack = createNativeStackNavigator<AnalysisStackParamList>();
const AnalyticsStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AnalyticsOverview" component={AnalyticsOverView} />
      <Stack.Screen name="AnalyticsDashboard" component={AnalyticsDashboard} />
      <Stack.Screen name="LinkDashboard" component={LinkDashboard} />
    </Stack.Navigator>
  );
};

export default AnalyticsStack;
