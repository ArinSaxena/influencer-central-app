import { getCatalogDetails } from '@/api/catalog/getCatalogDetails';
import { CatalogDetailsResponse, ServerProductCatalogItem } from '@/types/api';
import { useQuery } from '@tanstack/react-query';

export const useGetCatalogDetails = (data: { catalogueId: string; userName: string }) => {
  return useQuery({
    queryKey: ['catalog-details', data.catalogueId, data.userName],
    queryFn: () => getCatalogDetails<CatalogDetailsResponse>(data),
  });
};
