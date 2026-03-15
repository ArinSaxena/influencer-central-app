import { ProductCatalogItem } from '@/types/api';

export interface AddProductsProps {
  onClose?: () => void;
  onSave?: () => void;
  productLink: string;
  setProductLink: (productLink: string) => void;
  createProductLink: (link: string) => void;
  linkDetails: Map<string, ProductCatalogItem>;
  removeLink: (link: string) => void;
  addProductLoading: boolean;
  saveProductLoading: boolean;
}
