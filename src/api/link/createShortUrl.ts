import { LinkDetails } from '@/types/api';
import { axiosClient } from '../client/axiosClient';
import axios, { AxiosResponse } from 'axios';

export const createShortUrl = async <T>(params: LinkDetails): Promise<AxiosResponse<T>> => {
  try {
    const response = await axiosClient.post('shorten/create', params);
    return response;
  } catch (error) {
    throw new Error('Failed to create short url');
  }
};
