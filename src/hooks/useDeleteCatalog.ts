import { deleteCatalog } from '@/api/catalog/deleteCatalog';
import { useMutation } from '@tanstack/react-query';

export const useDeleteCatalog = () => {
  return useMutation({
    mutationKey: ['deleteCatalog'],
    mutationFn: (data: { catalogId: string; userName: string }) => {
      return deleteCatalog({ catalogId: data.catalogId, userName: data.userName });
    },
  });
};
