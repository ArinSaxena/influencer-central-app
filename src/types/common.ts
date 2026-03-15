import dayjs from 'dayjs';

export enum TOGGLE_ANALYTICS_OPTIONS {
  CITIES = 'Cities',
  STATES = 'States',
  //This is bascially item sold
  ORDER_COUNT = 'Sales',
  REVENUE = 'Revenue',
}

export function formatWeeklyDate(startDate: string) {
  const start = dayjs(startDate);
  const end = start.add(6, 'day');

  return `${start.format('MMM D')}–${end.format('D')}`;
}

export const formatMonthlyDate = (startDate: string) => {
  const start = dayjs(startDate);
  const month = start.format('MMM');
  const year = start.format('YY');

  return `${month} ${year}`;
};
