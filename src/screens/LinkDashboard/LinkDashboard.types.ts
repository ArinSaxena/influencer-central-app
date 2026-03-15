export enum TOP_PERFORMANCE_TYPE {
  CITIES = 'Cities',
  STATES = 'States',
}

export const DataOption: Record<TOP_PERFORMANCE_TYPE, 'city' | 'state'> = {
  [TOP_PERFORMANCE_TYPE.CITIES]: 'city',
  [TOP_PERFORMANCE_TYPE.STATES]: 'state',
};

export interface CityAnalytics {
  value: number;
  text: string;
  color: string;
}

export interface PieDataItem {
  value: number;
  text: string;
  color: string;
}

export type DailyDataResponse = {
  day: string;
  count: number;
};

export type WeeklyDataResponse = {
  year: number;
  week: number;
  count: number;
};

export type MonthlyDataResponse = {
  year: number;
  month: number;
  count: number;
};

export type CombinedDataResponse = {
  data: DailyDataResponse[] | WeeklyDataResponse[] | MonthlyDataResponse[];
  message: string;
};
