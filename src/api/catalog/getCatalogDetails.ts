import { AxiosResponse } from 'axios';
import { axiosClient } from '../client/axiosClient';

export const getCatalogDetails = async <T>(data: {
  catalogueId: string;
  userName: string;
}): Promise<AxiosResponse<T>> => {
  try {
    const response = await axiosClient.get(`/catalogue/${data.userName}/get/${data.catalogueId}`);
    return response;
  } catch (error) {
    throw new Error('Failed to fetch catalog details');
  }
};
