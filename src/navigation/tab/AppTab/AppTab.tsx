import HomeScreen from '@/screens/HomeScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppTabParamList } from './Apptab.types';
import { LinksStack } from '@/navigation/stacks';
import CatalogStack from '@/navigation/stacks/CatalogStack/CatalogStack';
import AnalyticsStack from '@/navigation/stacks/AnalyticsStack/AnalyticsStack';

export const AppTab = createBottomTabNavigator<AppTabParamList>();
export default function AppTabNavigator() {
  return (
    <AppTab.Navigator screenOptions={{ headerShown: false }}>
      <AppTab.Screen name="Home" component={HomeScreen} />
      <AppTab.Screen name="LinkStack" component={LinksStack} />
      <AppTab.Screen name="CatalogStack" component={CatalogStack} />
      <AppTab.Screen name="AnalysisStack" component={AnalyticsStack} />
    </AppTab.Navigator>
  );
}
