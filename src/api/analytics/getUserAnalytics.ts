import { TotalAnalytics } from '@/types/api';
import { axiosClient } from '../client/axiosClient';
import { AxiosResponse } from 'axios';

export const getUserAnalyticsData = async <T>(data: TotalAnalytics): Promise<AxiosResponse<T>> => {
  try {
    const result = await axiosClient.get<T>(
      `/user_analytics/get?start_date=${data.startDate}&end_date=${data.endDate}&analysis_type=${data.analysisType}&granularity=${data.granularity}&metrics=order_count,revenue&user_name=${data.userName}`
    );

    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
