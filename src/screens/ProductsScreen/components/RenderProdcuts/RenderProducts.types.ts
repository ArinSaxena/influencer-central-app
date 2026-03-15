import { Product } from '@/types/api';

export interface RenderProductsProps {
  productId: string;
  productName: string;
  productDescription: string;
  productCost: number;
  productImage: string;
}
