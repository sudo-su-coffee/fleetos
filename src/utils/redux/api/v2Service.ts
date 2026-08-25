import { createApi, fetchBaseQuery, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { getCookie } from '../../common.functions';
import { clearCookies } from '../../methods/methods';
import {
  AlertLogsResponse,
  PauseAlertPayload,
  PauseAlertResponse,
  UnpauseAlertPayload,
  UnpauseAlertResponse,
  VehicleSpecificAlertsResponse,
} from './interfaces/api_interface';
import { GetDriverByIdParams, GetDriverByIdResponse } from './modules/dco';
const BASE_URL = import.meta.env.VITE_API_URL_V2;
const DUMMY_JWT = import.meta.env.VITE_LOCAL_AUTH_TOKEN;

// Add environment enum
enum Environment {
  LOCAL = 'local',
  UAT = 'uat',
  DEV = 'dev',
  PROD = 'prod',
}

// Add response types
interface Vehicle {
  id: string;
  // add other vehicle properties
}

interface DocumentScore {
  score: number;
  // add other score properties
}

interface SignedUrlResponse {
  statusCode: number;
  status: string;
  message: string;
  data: {
    signedUrl: string;
  };
}

interface VehicleDocument {
  id: number;
  title: string;
  count: number;
  path: string;
}

interface VehicleDocumentsResponse {
  statusCode: number;
  status: string;
  message: string;
  data: VehicleDocument[];
}

interface VehicleDocumentDetailsParams {
  pageLimit: number;
  listOrder: 'asc' | 'desc';
  sortingField: string;
  pageNo: number;
  vehicleId: string;
  docType: string;
}

interface VehicleDocumentDetail {
  id: number;
  document_no: string;
  validity: string;
  is_active: boolean;
  path: string;
  registered_user_on_rc: string | null;
  vehicle_id: string;
  regnDate: string | null;
  created_by: string;
  updated_by: string;
  date_of_readiness: string | null;
  documentType: string;
  created_date: string;
  modified_date: string;
}

interface VehicleDocumentDetailsResponse {
  statusCode: number;
  status: string;
  message: string;
  data: {
    data: VehicleDocumentDetail[];
    total: number;
    page: number;
  };
}

interface Lead {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  city: string;
  source: string;
  buyDate: string;
  campaign: string;
  createdAt: string;
}

interface LeadsResponse {
  message: string;
  data: Lead[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalCount: number;
    limit: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

enum ROUTES {
  /* VEHICLE ROUTES */
  GET_VEHICLES = '/vehicle/getVehicles', // Added leading slash for consistency
  FETCH_VEHICLE_DOCUMENT_SCORE = '/vehicle/document-score/:id',
  GET_DOCUMENT_SIGNED_URL = '/aws/signed-url',
  GET_VEHICLE_DOCUMENTS = '/vehicle/document',
  GET_VEHICLE_DOCUMENT_DETAILS = '/vehicle/document/all',

  /* ALERT ROUTES */
  PAUSE_ALERT = '/alerts/pause',
  UNPAUSE_ALERT = '/alerts/unpause',
  VEHICLE_SPECIFIC_ALERTS = '/alerts/types',
  ALERT_LOGS = '/alerts/logs',

  /* LEADS ROUTES */
  GET_LEADS = '/leads',
}

const nestServiceBaseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  credentials: 'include',
  prepareHeaders: (headers) => {
    const token = getCookie('accessToken');
    const isLocalEnv = import.meta.env.VITE_ENVIRONMENT === Environment.LOCAL;

    if (isLocalEnv && (token || DUMMY_JWT)) {
      headers.set('Authorization', `Bearer ${token || DUMMY_JWT}`);
    }

    headers.set('Content-Type', 'application/json');
    headers.set('Accept', 'application/json');

    return headers;
  },
});

export const v2Api = createApi({
  reducerPath: 'v2Api',
  baseQuery: async (args, api, extraOptions) => {
    try {
      const result = await nestServiceBaseQuery(args, api, extraOptions);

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
      console.error('API Error:', error);
      return { error: { status: 500, data: 'Internal Server Error' } };
    }
  },
  tagTypes: ['Vehicles', 'DocumentScores', 'SignedUrls', 'VehicleDocuments', 'Leads'],
  endpoints: (builder) => ({
    fetchVehicles: builder.query<Vehicle[], void>({
      query: () => ({
        url: ROUTES.GET_VEHICLES,
        method: 'GET',
      }),
      providesTags: ['Vehicles'],
    }),
    fetchVehicleDocumentScore: builder.query<DocumentScore, { id: string }>({
      query: ({ id }) => ({
        url: ROUTES.FETCH_VEHICLE_DOCUMENT_SCORE.replace(':id', id),
        method: 'GET',
      }),
      providesTags: ['DocumentScores'],
    }),
    getDocumentSignedURL: builder.mutation<SignedUrlResponse, string>({
      query: (path) => ({
        url: `${ROUTES.GET_DOCUMENT_SIGNED_URL}?path=${encodeURIComponent(path)}`,
        method: 'GET',
      }),
      invalidatesTags: ['SignedUrls'],
    }),
    getVehicleDocumentLists: builder.mutation<VehicleDocumentsResponse, { vehicleId: string; leaseStartDate?: string }>({
      query: ({ vehicleId, leaseStartDate }) => {
        let url = `${ROUTES.GET_VEHICLE_DOCUMENTS}?vehicleId=${encodeURIComponent(vehicleId)}`;
        if (leaseStartDate) {
          url += `&leaseStartDate=${encodeURIComponent(leaseStartDate)}`;
        }
        return {
          url,
          method: 'GET',
        };
      },
      invalidatesTags: ['VehicleDocuments'],
    }),
    getVehicleDocumentDetails: builder.mutation<VehicleDocumentDetailsResponse, VehicleDocumentDetailsParams>({
      query: (params) => ({
        url: `${ROUTES.GET_VEHICLE_DOCUMENT_DETAILS}?pageLimit=${params.pageLimit}&listOrder=${params.listOrder}&sortingField=${params.sortingField}&pageNo=${params.pageNo}&vehicleId=${params.vehicleId}&docType=${params.docType}`,
        method: 'GET',
      }),
      invalidatesTags: ['VehicleDocuments'],
    }),
    getDriverById: builder.query<GetDriverByIdResponse, GetDriverByIdParams>({
      query: (params) => ({
        url: '/driver-details/getDriverById',
        method: 'GET',
        params,
      }),
    }),

    // Alert endpoints
    pauseAlert: builder.mutation<PauseAlertResponse, PauseAlertPayload>({
      query: (payload) => ({
        url: ROUTES.PAUSE_ALERT,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: payload,
      }),
    }),

    alertUnpause: builder.mutation<UnpauseAlertResponse, UnpauseAlertPayload>({
      query: (payload) => ({
        url: ROUTES.UNPAUSE_ALERT,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: payload,
      }),
    }),

    vehicleSpecificAlerts: builder.query<VehicleSpecificAlertsResponse, { vehicleId: string }>({
      query: ({ vehicleId }) => ({
        url: `${ROUTES.VEHICLE_SPECIFIC_ALERTS}/${vehicleId}`,
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      }),
    }),

    alertLogs: builder.query<
      AlertLogsResponse,
      {
        page?: number;
        limit?: number;
        vehicle_id?: string;
        status?: string;
        alert_type?: string;
        is_download?: string;
      }
    >({
      query: ({ page, limit, vehicle_id, status, alert_type, is_download } = {}) => {
        const params = new URLSearchParams();
        if (page) params.append('page', page.toString());
        if (limit) params.append('limit', limit.toString());
        if (vehicle_id) params.append('vehicle_id', vehicle_id);
        if (status) params.append('status', status);
        if (alert_type) params.append('alert_type', alert_type);
        if (is_download) params.append('is_download', is_download);

        return {
          url: `${ROUTES.ALERT_LOGS}?${params.toString()}`,
          method: 'GET',
          headers: {
            Accept: 'application/json',
          },
        };
      },
    }),

    // Leads endpoint
    getLeads: builder.query<LeadsResponse, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 } = {}) => ({
        url: `${ROUTES.GET_LEADS}?page=${page}&limit=${limit}`,
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      }),
      providesTags: ['Leads'],
    }),
  }),
});

export const {
  useFetchVehiclesQuery,
  useFetchVehicleDocumentScoreQuery,
  useGetDocumentSignedURLMutation,
  useGetVehicleDocumentListsMutation,
  useGetVehicleDocumentDetailsMutation,
  useGetDriverByIdQuery,
  usePauseAlertMutation,
  useAlertUnpauseMutation,
  useVehicleSpecificAlertsQuery,
  useAlertLogsQuery,
  useGetLeadsQuery,
  useLazyGetLeadsQuery,
} = v2Api;
