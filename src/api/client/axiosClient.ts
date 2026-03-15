import axios from 'axios';

export const axiosClient = axios.create({
  baseURL: 'https://samplifyv1.web.app',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});
