import { AxiosResponse } from 'axios';
import { axiosClient } from '../client/axiosClient';
import { ProductCatalogItem } from '@/types/api';

export const addProduct = async <T>(
  data: ProductCatalogItem,
  userName: string,
  catalogId: string
): Promise<AxiosResponse<T>> => {
  try {
    const response = await axiosClient.post(`product/${userName}/${catalogId}/add`, data);
    console.log(response);
    return response;
  } catch (error) {
    throw new Error('Failed to add product');
  }
};
