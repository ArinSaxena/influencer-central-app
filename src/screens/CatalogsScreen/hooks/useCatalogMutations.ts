import { useDeleteCatalog } from '@/hooks/useDeleteCatalog';
import { useGetProductCatalogs } from '@/hooks/useGetProductCatalogs';

export const useCatalogMutations = () => {
  const { mutate: deleteCatalog, isPending: deleteCatalogLoading } = useDeleteCatalog();
  const { refetch: refetchCatalogs } = useGetProductCatalogs('anubhav_test');

  const handleDeleteCatalog = (catalogId: string) => {
    console.log('catalogId', catalogId);
    deleteCatalog(
      { catalogId, userName: 'anubhav_test' },
      {
        onSuccess: () => {
          refetchCatalogs();
        },
      }
    );
  };

  return { handleDeleteCatalog, deleteCatalogLoading };
};
