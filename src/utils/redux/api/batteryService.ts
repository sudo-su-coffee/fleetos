import { createApi, fetchBaseQuery, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { getCookie } from '../../common.functions';
import { clearCookies } from '../../methods/methods';

const BASE_URL = import.meta.env.VITE_BATTERY_SERVICE_URL; // Add this new env variable
const DUMMY_JWT = import.meta.env.VITE_LOCAL_AUTH_TOKEN;

// Add environment enum for consistency
enum Environment {
  LOCAL = 'local',
  DEV = 'dev',
  PROD = 'prod',
}

const batteryServiceBaseQuery = fetchBaseQuery({
  baseUrl: BASE_URL || 'https://battery.alt-mobility.com', // fallback URL
  credentials: 'include',
  prepareHeaders: (headers) => {
    const token = getCookie('accessToken');
    const isLocalEnv = import.meta.env.VITE_ENVIRONMENT === Environment.LOCAL;

    if (isLocalEnv && (token || DUMMY_JWT)) {
      headers.set('Authorization', `Bearer ${token || DUMMY_JWT}`);
    } else if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }

    headers.set('Content-Type', 'application/json');
    headers.set('Accept', 'application/json');

    return headers;
  },
});

export const batteryApi = createApi({
  reducerPath: 'batteryApi',
  baseQuery: async (args, api, extraOptions) => {
    try {
      const result = await batteryServiceBaseQuery(args, api, extraOptions);

      if (result?.error) {
        const error = result.error as FetchBaseQueryError;
        if (error.status === 401) {
          clearCookies();
          localStorage.clear();
          sessionStorage.clear();
          window.location.href = `/signin?redirect=${window.location.pathname}`;
        }
      }
      return result;
    } catch (error) {
      console.error('Battery Service API Error:', error);
      return { error: { status: 500, data: 'Internal Server Error' } };
    }
  },
  tagTypes: ['BatteryFaults'],
  endpoints: () => ({}),
});
