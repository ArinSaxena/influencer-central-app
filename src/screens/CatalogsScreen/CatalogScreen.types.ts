export interface Catalog {
  catalogName: string;
  catalogDescription: string;
}

export interface LinkDetails {
  productLink: string;
}

export enum CatalogType {
  YOUR_PICKS = 'Your Picks',
  CURATED_PICKS = 'Curated Picks',
}
