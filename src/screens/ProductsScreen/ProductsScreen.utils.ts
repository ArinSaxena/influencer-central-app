import { Product } from '@/types/api';
import { RenderProductsProps } from './components/RenderProdcuts/RenderProducts.types';

export const convertProductToRenderProductsProps = (product: Product[]): RenderProductsProps[] => {
  //much similar like java int arr []=new int [size]
  const result = new Array(product.length);
  for (let i = 0; i < product.length; i++) {
    const item = product[i];
    result[i] = {
      productId: item.product_id,
      productName: item.product_name,
      productDescription: item.product_description,
      productCost: item.product_cost,
      productImage: item.product_image,
      catalogId: item.catalog_id,
    };
  }
  return result;
};
