import { AnalysisStackParamList } from '@/navigation/stacks/AnalyticsStack/AnalyticsStack.types';
import { CatalogStackParamList } from '@/navigation/stacks/CatalogStack/CatalogStack.types';
import { LinksStackParamList } from '@/navigation/stacks/LinksStack/LinksStack.types';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NavigatorScreenParams } from '@react-navigation/native';

//we use NavigatorScreenParams to pass the params to the screen
export type AppTabParamList = {
  Home: undefined;
  LinkStack: NavigatorScreenParams<LinksStackParamList>;
  CatalogStack: NavigatorScreenParams<CatalogStackParamList>;
  AnalysisStack: NavigatorScreenParams<AnalysisStackParamList>;
};

export type AppTabNavigationProp = BottomTabNavigationProp<AppTabParamList>;
