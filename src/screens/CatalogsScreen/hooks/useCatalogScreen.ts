import { useCallback, useMemo, useState } from 'react';
import { useCreateCatalog } from './useCreateCatalog';
import { CatalogType } from '../CatalogScreen.types';

import { CatalogScreenProps } from '@/navigation/stacks/CatalogStack/CatalogStack.types';
import { useGetProductCatalogs } from '@/hooks/useGetProductCatalogs';
import { useFocusEffect } from '@react-navigation/native';
import { CatalogItem } from '../components/RenderCatalog/RenderCatalog.types';
import { CatalogDetails } from '@/types/api';
import { useDeleteCatalog } from '@/hooks/useDeleteCatalog';

export const useCatalogScreen = ({ navigation }: CatalogScreenProps) => {
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState<number>(0);
  const [selectedCatalog, setSelectedCatalog] = useState<CatalogType>(CatalogType.YOUR_PICKS);

  const onCatalogPress = (catalogId: string) => {
    navigation.navigate('Products', { catalogId: catalogId });
  };

  const {
    data: catalogs,
    refetch: refetchCatalogs,
    isPending: catalogsLoading,
  } = useGetProductCatalogs('anubhav_test');

  const showCatalogsData = useMemo(() => {
    if (!catalogs?.data?.data) {
      return [];
    }
    const catalogsResponse: CatalogItem[] = catalogs.data?.data?.map((item: CatalogDetails) => {
      return {
        catalog_desc: item.description,
        catalog_id: item.catalogue_id,
        catalog_name: item.catalogue_name,
        created_at: item.created_at || '',
        id: item.catalogue_id,
        images: item.products.map((product) => product.image_link),
      };
    });

    return catalogsResponse;
  }, [catalogs]);

  useFocusEffect(
    useCallback(() => {
      refetchCatalogs();
    }, [refetchCatalogs])
  );

  return {
    isBottomSheetOpen,
    setIsBottomSheetOpen,
    selectedCatalog,
    setSelectedCatalog,
    onCatalogPress,
    showCatalogsData,
    catalogsLoading,
  };
};
