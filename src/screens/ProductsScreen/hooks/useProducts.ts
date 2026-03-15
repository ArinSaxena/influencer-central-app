import { useGetCatalogDetails } from '@/hooks/useGetCatalogDetails';
import { ServerProductCatalogItem } from '@/types/api';
import { useMemo } from 'react';

export const useProducts = (catalogId: string) => {
  const { data: products } = useGetCatalogDetails({
    catalogueId: catalogId,
    userName: 'anubhav_test',
  });

  const productsList = useMemo(() => {
    if (!products?.data?.data) {
      return [];
    }
    console.log(products?.data?.data.products);
    const productsData = products?.data?.data.products.map((product: ServerProductCatalogItem) => {
      return {
        productId: product.product_id,
        productName: product.product_title,
        productDescription: product.product_description,
        productCost: product.discounted_price,
        productImage: product.image_link,
      };
    });
    return productsData;
  }, [products]);

  return {
    productsList,
  };
};
