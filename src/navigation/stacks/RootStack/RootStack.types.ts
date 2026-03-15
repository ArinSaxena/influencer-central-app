import { AppTabParamList } from '@/navigation/tab/AppTab/AppTab.types';
import { NavigatorScreenParams } from '@react-navigation/native';

type RootStackParamList = {
  AuthStack: undefined;
  AppTab: NavigatorScreenParams<AppTabParamList>;
};

export default RootStackParamList;
