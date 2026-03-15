export interface CatalogItem {
  id: string;
  created_at: string;
  catalog_id: string;
  catalog_name: string;
  catalog_desc: string;
  images: string[];
}

export interface RenderCatalogProps {
  catalog: CatalogItem;
  onPress?: (catalogId: string) => void;
  onDeletePress?: (catalogId: string) => void;
}
