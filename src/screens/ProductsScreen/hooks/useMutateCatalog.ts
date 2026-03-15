import { useAddProduct } from '@/hooks/useAddProduct';
import { useGetCatalogDetails } from '@/hooks/useGetCatalogDetails';
import { useProductLinkProcessor } from '@/hooks/useProductLinkProcessor';
import { ProductCatalogItem } from '@/types/api';
import { useState } from 'react';

export const useMutateCatalog = (catalogId: string) => {
  const [linkToAdd, setLinkToAdd] = useState<string>('');
  const [addProductLoading, setAddProductLoading] = useState<boolean>(false);
  const [saveProductLoading, setSaveProductLoading] = useState<boolean>(false);
  const [linkDetails, setLinkDetails] = useState<Map<string, ProductCatalogItem>>(new Map());
  const { processProductLink } = useProductLinkProcessor();
  const { mutate: insertProducts } = useAddProduct();
  const { refetch: refetchCatalogDetails } = useGetCatalogDetails({
    catalogueId: catalogId,
    userName: 'anubhav_test',
  });

  //User can add max 5 links at a time
  const addProductsInCatalog = async () => {
    const links = Array.from(linkDetails.keys());
    if (links.length === 0) return;
    setSaveProductLoading(true);
    insertProducts(
      {
        catalogId,
        userName: 'anubhav_test',
        data: Array.from(linkDetails.values())[0],
      },
      {
        onSuccess: (data) => {
          setLinkDetails(new Map());
          setSaveProductLoading(false);
          refetchCatalogDetails();
        },
        onError: (error) => {
          console.log(error);
        },
      }
    );

    setAddProductLoading(false);
    setLinkToAdd('');
  };

  const createProductLink = async (link: string) => {
    if (link.trim() !== '') {
      try {
        setAddProductLoading(true);
        const result = await processProductLink(link);
        if (!result) {
          throw new Error('Failed to process product link');
        }
        const productLink: string = result?.shortUrl || '';
        const productDetails: ProductCatalogItem = result?.catalogItem;
        setLinkDetails(new Map(linkDetails.set(productLink, productDetails)));
      } catch (error) {
        console.log(error);
      } finally {
        setAddProductLoading(false);
        setLinkToAdd('');
      }
    }
  };

  const removeLink = (link: string) => {
    if (!linkDetails.has(link)) {
      return;
    }
    const newLinkDetails = new Map(linkDetails);
    newLinkDetails.delete(link);
    setLinkDetails(newLinkDetails);
  };

  return {
    linkToAdd,
    setLinkToAdd,
    linkDetails,
    createProductLink,
    addProductsInCatalog,
    addProductLoading,
    removeLink,
    saveProductLoading,
  };
};
