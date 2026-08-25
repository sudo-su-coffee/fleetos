import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import { paramToString, getCookie } from '../common.functions';
import { clearCookies } from '../methods/methods';
import toast from 'react-hot-toast';
import { PUBLIC_ROUTES } from '../../AppRoutes';

/*-------------------------------------------------------- V1 Config --------------------------------------------------------*/
const basicAuthToken = `Basic ${import.meta.env.VITE_BASIC_AUTH_TOKEN}`;
const axiosApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization:
      import.meta.env.VITE_ENVIRONMENT === 'local'
        ? ` Bearer ${import.meta.env.VITE_LOCAL_AUTH_TOKEN}`
        : basicAuthToken,
  },
});

axiosApi.interceptors.request.use(
  function (config) {
    return config;
  },
  function (error) {
    return Promise.reject(error);
  },
);
axiosApi.interceptors.response.use(
  function (response) {
    if (response) {
      return response;
    }

    throw response;
  },
  async function (error) {
    if (error.response?.status == 401 || error.request?.statusText == 'Unauthorized') {
      toast.error('Unauthorized access. Logging out...', { duration: 2000 });
      clearCookies();
      localStorage.clear();
      sessionStorage.clear();
      setTimeout(() => {
        window.location.href = `${PUBLIC_ROUTES.SignIn.path}?redirect=${window.location.pathname}`;
      }, 3000);
    }
    return Promise.reject(error);
  },
);

export default axiosApi;

export const get = async <T>(
  url: string,
  data?: any,
  config: AxiosRequestConfig<any> | undefined = {},
): Promise<T> => {
  let params = paramToString(data);
  return axiosApi.get(data ? url + '?' + params : url, { ...config }).then((response) => response.data);
};

export async function post<T>(
  url: string,
  data: any,
  config: AxiosRequestConfig<any> | undefined = {},
): Promise<T> {
  return axiosApi.post(url, { ...data }, { ...config }).then((response) => response.data);
}

export async function postForm<T>(
  url: string,
  data: any,
  config: AxiosRequestConfig<any> | undefined = {},
): Promise<T> {
  return axiosApi
    .post(url, data, {
      ...config,
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    .then((response) => response.data);
}

/*-------------------------------------------------------- V2 Config --------------------------------------------------------*/

export const axiosService: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL_V2,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization:
      import.meta.env.VITE_ENVIRONMENT === 'local'
        ? ` Bearer ${import.meta.env.VITE_LOCAL_AUTH_TOKEN}`
        : undefined,
  },
});

axiosService.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => config,
  (error: AxiosError) => Promise.reject(error),
);

axiosService.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response?.status == 401 || error.request?.statusText == 'Unauthorized') {
      toast.error('Unauthorized access. Logging out...', { duration: 2000 });
      clearCookies();
      localStorage.clear();
      sessionStorage.clear();
      setTimeout(() => {
        window.location.href = `${PUBLIC_ROUTES.SignIn.path}?redirect=${window.location.pathname}`;
      }, 3000);
    }
    //@TODO: Add Error Handling Logic
    return Promise.reject(error);
  },
);

/*-------------------------------------------------------- Nest Service Config --------------------------------------------------------*/
export const nestService: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_NEST_SERVICE_URL,
  withCredentials: true,
  headers: {
    Authorization:
      import.meta.env.VITE_ENVIRONMENT === 'local'
        ? `Bearer ${import.meta.env.VITE_LOCAL_AUTH_TOKEN}`
        : undefined,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});
export const nestBatteryService: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_BATTERY_SERVICE_URL,
  withCredentials: true,
  headers: {
    Authorization:
      import.meta.env.VITE_ENVIRONMENT === 'local'
        ? `Bearer ${import.meta.env.VITE_LOCAL_AUTH_TOKEN}`
        : undefined,
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});
