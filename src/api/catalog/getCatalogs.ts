import { CatalogResponse } from '@/types/api';
import { AxiosResponse } from 'axios';
import { axiosClient } from '../client/axiosClient';

export const getCatalogs = async <T>(userId: string): Promise<AxiosResponse<T>> => {
  try {
    const response = axiosClient.get(`/catalogue/${userId}/get_all`);
    return response;
  } catch (err) {
    console.error('Error fetching catalogs:', err);
    throw err;
  }
};
