import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type CatalogStackParamList = {
  Catalogs: undefined;
  Products: { catalogId: string };
};

export type CatalogScreenProps = NativeStackScreenProps<CatalogStackParamList, 'Catalogs'>;

export type ProductScreenProps = NativeStackScreenProps<CatalogStackParamList, 'Products'>;
