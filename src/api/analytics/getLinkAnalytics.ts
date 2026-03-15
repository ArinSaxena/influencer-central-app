import { LinkAnalytics } from '@/types/api';
import axios, { AxiosResponse } from 'axios';
import { axiosClient } from '../client/axiosClient';

export const getLinkAnalytics = async <T>(data: LinkAnalytics): Promise<AxiosResponse<T>> => {
  try {
    const response = await axiosClient.get(
      `/link_analytics/get?start_date=${data.startDate}&end_date=${data.endDate}&granularity=${data.granularity}&metrics=count&limit=${data.limit}&analyticsType=${data.analyticsType}&owner_user_name=${data.userName}`
    );

    return response;
  } catch (error) {
    console.error(error);
    throw new Error('Failed to get link analytics');
  }
};
