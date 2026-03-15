import { addProduct } from '@/api/catalog/addProduct';
import { ProductCatalogItem } from '@/types/api';
import { useMutation } from '@tanstack/react-query';

export const useAddProduct = () => {
  return useMutation({
    mutationKey: ['add-single-product'],
    mutationFn: (data: { data: ProductCatalogItem; userName: string; catalogId: string }) => {
      console.log(data);
      return addProduct<{ message: string; status: string }>(
        data.data,
        data.userName,
        data.catalogId
      );
    },
  });
};
//useMutatio only accepts one argument
