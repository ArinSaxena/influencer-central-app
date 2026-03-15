import { useQuery } from '@tanstack/react-query';
import { getProductDetails } from '@/api/product/getProductDetails';

export const useGetProductDetails = (productUrl: string) => {
  return useQuery({
    queryKey: ['getProductDetails', productUrl],
    queryFn: () => getProductDetails(productUrl),
  });
};
