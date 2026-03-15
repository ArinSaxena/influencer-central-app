import { getProducts } from '@/api/product/getProducts';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

export const useGetProducts = (catalogId: string) => {
  return useQuery({ queryKey: ['getProducts', catalogId], queryFn: () => getProducts(catalogId) });
};
