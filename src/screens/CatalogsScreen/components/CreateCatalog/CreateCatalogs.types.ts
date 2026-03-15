import { Catalog } from '../../CatalogScreen.types';

export interface CreateCatalogProps {
  handleClose: () => void;
  setCatalogDetails: (details: Catalog) => void;
  handleAddLink: (linkDetails: string) => void;
  links: string[];
  setLinks: (links: string[]) => void;
  handleCreateCatalog: () => void;
  catalogDetails: Catalog;
  linkCreationLoading: boolean;
}

export interface CreateCatalogData {
  catalogDetails: Catalog;
  name: string;
  description: string;
}

export interface CreateCatalogFormData {
  name: string;
  description: string;
}
