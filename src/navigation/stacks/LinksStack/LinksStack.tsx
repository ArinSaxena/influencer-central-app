import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LinksStackParamList } from './LinksStack.types';
import LinksScreen from '@/screens/LinksScreen';

const Stack = createNativeStackNavigator<LinksStackParamList>();

const LinksStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: true }}>
      <Stack.Screen name="LinksScreen" component={LinksScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
};

export default LinksStack;
