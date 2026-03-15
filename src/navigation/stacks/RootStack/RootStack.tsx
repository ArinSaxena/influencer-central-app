import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthStack from '../AuthStack/AuthStack';
import RootStackParamList from './RootStack.types';
import AppTabNavigator from '@/navigation/tab/AppTab/AppTab';

const RootStack = createNativeStackNavigator<RootStackParamList>();

function RootStackNavigator() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="AuthStack" component={AuthStack} />
      <RootStack.Screen name="AppTab" component={AppTabNavigator} />
    </RootStack.Navigator>
  );
}

export default RootStackNavigator;
