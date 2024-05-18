import axios, { AxiosRequestConfig } from 'axios';

import { HOST_API } from 'src/config-global';

// ----------------------------------------------------------------------

import { localStorageGetItem } from './storage-available';

// ----------------------------------------------------------------------

const axiosInstance = axios.create({ baseURL: HOST_API });

axiosInstance.interceptors.response.use(
  (res) => res,
  (error) => Promise.reject((error.response && error.response.data) || 'Something went wrong')
);

export default axiosInstance;

// ----------------------------------------------------------------------

export const fetcher = async (args: string | [string, AxiosRequestConfig]) => {
  const langStorage = localStorageGetItem('i18nextLng');

  const [url, config] = Array.isArray(args) ? args : [args];
  axiosInstance.defaults.headers.common['x-lang'] = langStorage;
  const res = await axiosInstance.get(url, { ...config });

  return res.data;
};

// ----------------------------------------------------------------------

export const endpoints = {
  chat: '/api/chat',
  kanban: '/api/kanban',
  calendar: '/api/calendar',
  auth: {
    me: '/api/auth/me',
    login: '/api/auth/login',
    register: '/api/auth/register',
  },
  mail: {
    list: '/api/mail/list',
    details: '/api/mail/details',
    labels: '/api/mail/labels',
  },
  post: {
    list: '/api/post/list',
    details: '/api/post/details',
    latest: '/api/post/latest',
    search: '/api/post/search',
  },
  product: {
    list: '/api/product/list',
    details: '/api/product/details',
    search: '/api/product/search',
  },
  travelStyle: {
    list: '/api/v1/travel-type',
    details: '/api/v1/travel-type',
    search: '/api/product/search',
  },
  lang: {
    list: '/api/v1/langs',
    details: '/api/v1/langs',
    search: '/api/product/search',
  },
  vendor: {
    list: '/api/v1/vendor',
    details: '/api/v1/vendor',
    search: '/api/product/search',
  },
  tour: {
    list: '/api/v1/tours',
    details: '/api/v1/tours',
    search: '/api/product/search',
  },
};
