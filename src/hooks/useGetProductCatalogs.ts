import { useQuery } from '@tanstack/react-query';
import { getCatalogs } from '@/api/catalog/getCatalogs';
import { CatalogResponse } from '@/types/api';

export const useGetProductCatalogs = (userId: string) => {
  return useQuery({
    queryKey: ['getCatalogs', userId],
    queryFn: () => getCatalogs<CatalogResponse>(userId),
  });
};
