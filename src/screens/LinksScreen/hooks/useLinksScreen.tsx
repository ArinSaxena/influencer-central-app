import { useState } from 'react';
import { LinkDataProps } from '../LinksScreen.types';
import { linksDummyData } from '../LinksScreen.utils';

export const useLinksScreen = () => {
  const [links, setLinks] = useState<LinkDataProps[]>(linksDummyData);
  const [searchLink, setSearchLink] = useState<string>();

  return {
    links,
    searchLink,
    setSearchLink,
  };
};
