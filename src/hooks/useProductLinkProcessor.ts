import { Alert } from 'react-native';

import { AffiliateProduct, AffiliateLinkResponse, ProductCatalogItem } from '@/types/api';
import { useCreateShortUrl } from './useCreateShortUrl';
import { getProductDetails } from '@/api/product/getProductDetails';

interface ProcessedLinkResult {
  catalogItem: ProductCatalogItem;
  shortUrl: string;
  deepLink: string;
}

interface UseProductLinkProcessorReturn {
  processProductLink: (linkDetails: string) => Promise<ProcessedLinkResult | null>;
}

export const useProductLinkProcessor = (): UseProductLinkProcessorReturn => {
  const { mutateAsync: createShortUrl } = useCreateShortUrl();

  const processProductLink = async (linkDetails: string): Promise<ProcessedLinkResult | null> => {
    if (!linkDetails || !isValidUrl(linkDetails)) {
      Alert.alert('Invalid product link');
      return null;
    }

    try {
      const [shortUrlResult, productDetailsResult] = await Promise.allSettled([
        createShortUrl(
          {
            created_by: 'anubhav_test',
            original_url: linkDetails,
            utm_campaign: 'spring_sale',
            utm_medium: 'email',
            utm_source: 'newsletter',
          },
          {
            onError: (error: any) => {
              console.error('Short URL creation failed:', error);
              Alert.alert('Error creating short URL');
            },
            onSuccess: (data: any) => {
              console.log('Short URL created successfully:', data);
            },
            onSettled: (data: any, error: any) => {
              if (error) {
                console.warn('Short URL settled with error:', error);
              }
            },
          }
        ),
        getProductDetails(linkDetails),
      ]);

      if (shortUrlResult.status === 'rejected') {
        console.error('Short URL API failed:', shortUrlResult.reason);
        Alert.alert('Short URL creation failed');
        return null;
      }

      if (productDetailsResult.status === 'rejected') {
        console.error('Product details API failed:', productDetailsResult.reason);
        Alert.alert('Error fetching product details');
        return null;
      }

      const productDetailsResponse: AffiliateProduct = productDetailsResult.value?.data?.response;
      const createShortUrlResponse: AffiliateLinkResponse = shortUrlResult.value
        ?.data as AffiliateLinkResponse;

      console.log(productDetailsResponse);

      if (
        !productDetailsResponse ||
        !createShortUrlResponse ||
        !productDetailsResult.value?.data?.domain
      ) {
        throw new Error('Missing required data from API responses');
      }

      const domain = productDetailsResult.value.data.domain;

      const catalogItem: ProductCatalogItem = {
        name: productDetailsResponse.product_title,
        description: productDetailsResponse.description,
        domain: domain,
        image_link: productDetailsResponse.image,
        actual_price: productDetailsResponse.price.actual_price,
        discounted_price: productDetailsResponse.price.discounted_price,
        product_title: productDetailsResponse.product_title,
        affiliate_link: createShortUrlResponse.deep_link,
        product_description: productDetailsResponse.description,
        average_rating: productDetailsResponse.rating,
        review_count: 0,
        original_link: linkDetails,
        short_link: createShortUrlResponse.short_url,
      };

      return {
        catalogItem,
        shortUrl: createShortUrlResponse.short_url,
        deepLink: createShortUrlResponse.deep_link,
      };
    } catch (error) {
      console.error('Error in processProductLink:', error);
      Alert.alert('Failed to process product link', error as string);
      return null;
    }
  };

  return {
    processProductLink,
  };
};

const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};
