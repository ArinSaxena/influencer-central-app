import { useState } from 'react';
import { Catalog } from '../CatalogScreen.types';
import { useCreateProductLink } from '@/hooks/useCreateProductLink';
import { Alert } from 'react-native';
import { isValidUrl } from '../CatalogScreen.utils';
import { useProductLinkProcessor } from '@/hooks/useProductLinkProcessor';

export const useCreateCatalog = () => {
  const [catalogDetails, setCatalogDetails] = useState<Catalog>({
    catalogName: '',
    catalogDescription: '',
  });

  const { processProductLink } = useProductLinkProcessor();

  const [linkCreationLoading, setLinkCreationLoading] = useState(false);

  const [links, setLinks] = useState<string[]>([]);
  const { handleCreateProductLink } = useCreateProductLink();

  const handleCatalogDetails = (details: Catalog) => {
    setCatalogDetails(details);
  };

  const handleCreateCatalog = () => {
    if (
      catalogDetails.catalogName.trim() === '' ||
      catalogDetails.catalogDescription.trim() === '' ||
      links.length === 0
    ) {
      Alert.alert('Please enter a catalog name and description');
      return;
    }

    const catalogObject = {
      catalogName: catalogDetails.catalogName,
      catalogDescription: catalogDetails.catalogDescription,
      links: links,
    };

    console.log('catalogObject', catalogObject);
    setCatalogDetails({
      catalogName: '',
      catalogDescription: '',
    });
    setLinks([]);

    //here we are creating the catalog
    //will make an api call here
    console.log('catalogDetails', catalogDetails);
    console.log('links', links);
  };

  const handleAddLink = async (linkDetails: string) => {
    if (!linkDetails || !isValidUrl(linkDetails)) {
      // Add a URL validation helper if needed
      Alert.alert('Invalid product link');
      return;
    }
    setLinkCreationLoading(true);
    try {
      const result = await processProductLink(linkDetails);
      const productDetails = result?.catalogItem;
      if (result) {
        setLinks([...links, result.shortUrl]);
      }
    } catch (error) {
      console.log('error', error);
    } finally {
      setLinkCreationLoading(false);
    }
  };

  return {
    catalogDetails,
    handleCatalogDetails,
    setCatalogDetails,
    handleAddLink,
    links,
    handleCreateCatalog,
    setLinks,
    linkCreationLoading,
  };
};
