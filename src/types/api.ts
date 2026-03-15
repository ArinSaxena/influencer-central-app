export interface Product {
  product_id: string;
  product_name: string;
  product_description: string;
  product_cost: number;
  product_image: string;
  catalog_id: string;
}

export interface Catalog {
  id: string;
  created_at: string;
  catalog_id: string;
  catalog_name: string;
  catalog_description: string;
  images: string[];
}

export interface TotalAnalytics {
  startDate: string;
  endDate: string;
  analysisType: ANALYSIS_TYPE;
  granularity: GRANULARITY;
  userName: string;
}

export type AnalyticsResponse = {
  message: string;
  data: {
    time_period: string;
    order_count: number;
    total_revenue: number;
  }[];
};

export enum GRANULARITY {
  DAY = 'day',
  WEEK = 'week',
  MONTH = 'month',
  YEAR = 'year',
}

export enum ANALYSIS_TYPE {
  GRANULAR = 'granular',
  BRAND = 'brand',
  CATEGORY = 'category',
  TOTAL = 'total',
}
//following are the analytics types for link analytics
export enum ANALYSIS_TYPE_LINK {
  TOTAL = 'total',
  COUNTRY = 'country',
  STATE = 'state',
  CITY = 'city',
  DEVICE_TYPE = 'device_type',
  NETWORK = 'network',
}

export interface LinkAnalytics {
  startDate: string;
  endDate: string;
  granularity: GRANULARITY;
  analyticsType: ANALYSIS_TYPE_LINK;
  userName: string;
  limit: number;
}

export type LinkAnalyticsResponse = {
  message: string;
  data: {
    count: number;
    year: number;
  }[];
};

export type LinkDetails = {
  created_by: string;
  original_url: string;
  utm_campaign: string;
  utm_medium: string;
  utm_source: string;
};

export interface ProductCatalogItem {
  name: string;
  description: string;
  domain: string;
  image_link: string;
  actual_price: number;
  discounted_price: number;
  product_title: string;
  product_description: string;
  average_rating: number;
  review_count: number;
  original_link: string;
  short_link: string;
  affiliate_link: string;
}

export interface AffiliateProduct {
  affiliate_link: string; // Deep link with tracking params
  description: string; // Product description (can be short or detailed depending on source)
  image: string; // Primary product image
  images: string[]; // Additional images (can be 1 or many)
  price: {
    actual_price: number; // MRP (original price)
    discounted_price: number; // Discounted / selling price
    currency: string; // Currency code, e.g. "INR"
    symbol: string; // Currency symbol, e.g. "₹"
  };
  product_title: string; // Product name/title
  rating: number; // Average rating (can be float or int)
  short_link: string; // Shortened affiliate link
  url?: string; // Optional direct product page link (not always present)
  web_title: string; // Title used for webpage metadata
  product_id: string;
}

export interface AffiliateLinkResponse {
  deep_link: string;
  expires_at: string;
  short_url: string;
}

export interface ServerProductCatalogItem extends ProductCatalogItem {
  product_id: string;
  created_at: string;
}

//this is the response i will get when i will call all catalogs
export interface CatalogDetails {
  catalogue_id: string;
  catalogue_name: string;
  description: string;
  created_at?: string;
  products: ProductCatalogItem[];
}

//this is the type when i will call all catalogs complete type
export type CatalogResponse = {
  message: string;
  data: CatalogDetails[];
};

//type when we will get only one catalog details from erver
export interface SingleCatalogDetails extends CatalogDetails {
  products: ServerProductCatalogItem[];
}

//this is the response structure which i will get for a single catalog details
export interface CatalogDetailsResponse {
  message: string;
  data: SingleCatalogDetails;
}

export interface BrandAnalyticsResponse {
  message: string;
  data: {
    brand: string;
    order_count: number;
    total_revenue: number;
  }[];
}
