import { AxiosResponse } from 'axios';
import { axiosClient } from '../client/axiosClient';

export const deleteCatalog = async <T>({
  catalogId,
  userName,
}: {
  catalogId: string;
  userName: string;
}): Promise<AxiosResponse<T>> => {
  try {
    console.log('api called happened', { catalogId, userName });
    const response = await axiosClient.delete(`/catalogue/${userName}/delete/${catalogId}`);
    console.log('response', response);
    return response;
  } catch (error) {
    console.error('Error deleting catalog:', error);
    throw new Error('Failed to delete catalog');
  }
};
