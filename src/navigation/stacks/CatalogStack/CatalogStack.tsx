import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CatalogStackParamList } from './CatalogStack.types';
import CatalogsScreen from '@/screens/CatalogsScreen';
import ProductsScreen from '@/screens/ProductsScreen';

export const Stack = createNativeStackNavigator<CatalogStackParamList>();

const CatalogStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Catalogs" component={CatalogsScreen} />
      <Stack.Screen name="Products" component={ProductsScreen} />
    </Stack.Navigator>
  );
};

export default CatalogStack;
