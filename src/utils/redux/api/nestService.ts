import { createApi, fetchBaseQuery, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { AuditDetailsResponse, AuditListResponse, AuditReviewResponse, InspectionListResponse, InspectionDetailsResponse } from '../../../utils/types/api.types';
import { getCookie } from '../../common.functions';
import { clearCookies } from '../../methods/methods';
import { DashboardAnalyticsResponse } from './interfaces/api_interface';
const BASE_URL = import.meta.env.VITE_NEST_SERVICE_URL;
const DUMMY_JWT = import.meta.env.VITE_LOCAL_AUTH_TOKEN;

// Add environment enum for consistency
enum Environment {
  LOCAL = 'local',
  DEV = 'dev',
  PROD = 'prod',
}

type AuditMetrics = any;

enum ROUTES {
  /* AUDIT ROUTES */
  FETCH_AUDIT_METRICS = '/vehicle/audit/metrics', // Added leading slash for consistency
  FETCH_ALL_AUDITS = '/vehicle/audit/list',
  FETCH_AUDIT_DETAILS = '/vehicle/audit/details?auditId=:id',
  FETCH_INSPECTION_DETAILS = '/vehicle/audit/details?auditId=:id', // Same endpoint, different response structure
  ADD_COMMENT = '/vehicle/audit/add-comment',
  GET_AUDIT_REVIEW = '/vehicle/audit/get-audit-review?auditId=:id',
  POST_AUDIT_REVIEW = 'vehicle/audit/add-audit-review',
  /* PDI ROUTES (TODO: confirm exact backend routes/params) */
  // Listing uses the same endpoint as audits with audit_type=PDI
  FETCH_ALL_PDIS = '/vehicle/audit/list',
  // PDI details currently use the same audit details endpoint (auditId param)
  FETCH_PDI_DETAILS = '/vehicle/audit/details?auditId=:id',
  // PDI review (if/when enabled) is expected to align with audit review endpoint (auditId param)
  GET_PDI_REVIEW = '/vehicle/audit/get-audit-review?auditId=:id',
  /* DASHBOARD ROUTES */
  FETCH_DASHBOARD_ANALYTICS = '/vehicle/vehicles/assets-listing',
  /* RC FITNESS ROUTES */
  FETCH_RC_FITNESS = '/vehicle/rc/fitness',
  FETCH_RC_FITNESS_COUNT = '/vehicle/rc/fitness-filter-count',
  UPLOAD_RC_FITNESS_RENEWAL = '/vehicle/rc/upload-renewal',
  PROCESS_BATTERY_ANALYSIS = 'https://vt4omptdg5ngagupubjigxuche0ybfxx.lambda-url.ap-south-1.on.aws',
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

    // headers.set('Content-Type', 'application/json');
    // headers.set('Accept', 'application/json');

    return headers;
  },
});

export const nestApi = createApi({
  reducerPath: 'nestApi',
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
  tagTypes: [
    'AuditMetrics',
    'Audits',
    'AuditDetails',
    'AuditReview',
    'AuditsTotal',
    'Manufacturers',
    'Models',
    'Hub',
    'Expenses',
    'VehicleStatus',
    'DeliveryChallan',
    'Tranche',
    'Lender',
    'Lessor',
    'Dealer',
    'ServiceGarages',
    'ServiceRequests',
    'ServiceRequestCounts',
    'accessory',
    'scrap',
    'vendor',
    'AlertConfig',
    'fleetDashboard',
    'RCFitness'
  ], // Add cache tags
  endpoints: (builder) => ({
    /**
     * Fetches audit metrics data
     * @returns {AuditMetrics} Audit metrics information
     * @throws {Error} When the API request fails
     * @example
     * const { data, error, isLoading } = useFetchAuditMetricsQuery();
     */
    fetchAuditMetrics: builder.query<AuditMetrics, void>({
      query: () => ({
        url: ROUTES.FETCH_AUDIT_METRICS,
        method: 'GET',
      }),
      providesTags: ['AuditMetrics'],
    }),

    /**
     * Fetches paginated list of all audits with optional filtering
     * @param {Object} params Query parameters
     * @param {number} params.pageNo Page number for pagination
     * @param {number} params.limit Number of items per page
     * @param {string} params.filterString Additional filter criteria as URL query string
     * @returns {AuditMetrics} Paginated audit list
     * @throws {Error} When the API request fails
     * @example
     * const { data, error, isLoading } = useFetchAllAuditsQuery({
     *   pageNo: 1,
     *   limit: 10,
     *   filterString: '&status=active'
     * });
     */
    fetchAllAudits: builder.query<AuditListResponse, { pageNo: number; limit: number; filterString: string }>(
      {
        query: ({ pageNo, limit, filterString }) =>
          `${ROUTES.FETCH_ALL_AUDITS}?page_no=${pageNo}&limit=${limit}${filterString}`,
        providesTags: ['Audits'],
      },
    ),

    /**
     * Fetches paginated list of PDIs with optional filtering
     * NOTE: This is intentionally separate from audits. Update ROUTES.FETCH_ALL_PDIS if backend differs.
     */
    fetchAllPdis: builder.query<AuditListResponse, { pageNo: number; limit: number; filterString: string }>(
      {
        query: ({ pageNo, limit, filterString }) =>
          `${ROUTES.FETCH_ALL_PDIS}?page_no=${pageNo}&limit=${limit}&audit_type=PDI${filterString}`,
        providesTags: ['Audits'],
      },
    ),

    /**
     * Fetches paginated list of inspections with optional filtering
     * @param {Object} params Query parameters
     * @param {number} params.pageNo Page number for pagination
     * @param {number} params.limit Number of items per page
     * @param {string} params.filterString Additional filter criteria as URL query string
     * @returns {AuditListResponse} Paginated inspection list
     * @throws {Error} When the API request fails
     * @example
     * const { data, error, isLoading } = useFetchInspectionsQuery({
     *   pageNo: 1,
     *   limit: 10,
     *   filterString: '&status=active'
     * });
     */
    fetchInspections: builder.query<InspectionListResponse, { pageNo: number; limit: number; filterString: string }>(
      {
        query: ({ pageNo, limit, filterString }) =>
          `${ROUTES.FETCH_ALL_AUDITS}?page_no=${pageNo}&limit=${limit}&audit_type=INSPECTION${filterString}`,
        providesTags: ['Audits'],
      },
    ),
    fetchTotalAudits: builder.query<
      AuditListResponse,
      { pageNo: number; limit: number; filterString: string }
    >({
      query: ({ pageNo, limit, filterString }) =>
        `${ROUTES.FETCH_ALL_AUDITS}?page_no=${pageNo}&limit=${limit}${filterString}`,
      providesTags: ['AuditsTotal'],
    }),

    /**
     * Fetches detailed information for a specific audit
     * @param {string} id The audit ID
     * @returns {AuditDetailsResponse} Detailed audit information
     * @throws {Error} When the API request fails
     * @example
     * const { data, error, isLoading } = useFetchAuditDetailsQuery('audit-123');
     */
    fetchAuditDetails: builder.query<AuditDetailsResponse, string>({
      query: (id) => ROUTES.FETCH_AUDIT_DETAILS.replace(':id', id),
      providesTags: ['AuditDetails'],
    }),

    /**
     * Fetches detailed information for a specific PDI
     * NOTE: Uses AuditDetailsResponse shape for now to keep existing UI working; adjust types when PDI API stabilizes.
     */
    fetchPdiDetails: builder.query<AuditDetailsResponse, string>({
      query: (id) => ROUTES.FETCH_PDI_DETAILS.replace(':id', id),
      providesTags: ['AuditDetails'],
    }),

    /**
     * Fetches detailed information for a specific inspection
     * @param {string} id The inspection ID
     * @returns {InspectionDetailsResponse} Detailed inspection information
     * @throws {Error} When the API request fails
     * @example
     * const { data, error, isLoading } = useFetchInspectionDetailsQuery('inspection-123');
     */
    fetchInspectionDetails: builder.query<{ data: InspectionDetailsResponse }, string>({
      query: (id) => ROUTES.FETCH_INSPECTION_DETAILS.replace(':id', id),
      providesTags: ['AuditDetails'],
    }),

    /**
     * Adds a comment to an audit
     * @param {string} auditId The ID of the audit to add the comment to
     * @param {string} comment The comment to add
     * @returns {void}
     * @throws {Error} When the API request fails
     * @example
     * const { data, error, isLoading } = useAddCommentMutation();
     */
    addComment: builder.mutation<
      void,
      { auditId: number; type: string; cost: string; comment: string; feedback: string }
    >({
      query: (addAuditCommentPayload) => ({
        url: ROUTES.ADD_COMMENT,
        method: 'POST',
        body: addAuditCommentPayload,
      }),
      invalidatesTags: ['AuditDetails', 'AuditReview', 'Audits'],
    }),

    /**
     * Fetches the review for a specific audit
     * @param {string} auditId The ID of the audit to fetch the review for
     * @returns {AuditReviewResponse} The review for the specified audit
     * @throws {Error} When the API request fails
     * @example
     * const { data, error, isLoading } = useGetAuditReviewQuery('123');
     */
    getAuditReview: builder.query<AuditReviewResponse, string>({
      query: (auditId) => ROUTES.GET_AUDIT_REVIEW.replace(':id', auditId),
      providesTags: ['AuditReview', 'AuditDetails'],
    }),

    /**
     * Fetches the review for a specific PDI
     * NOTE: Update ROUTES.GET_PDI_REVIEW if backend differs.
     */
    getPdiReview: builder.query<AuditReviewResponse, string>({
      query: (pdiId) => ROUTES.GET_PDI_REVIEW.replace(':id', pdiId),
      providesTags: ['AuditReview', 'AuditDetails'],
    }),

    /**
     * Submits a review for a specific audit
     * @param {Object} params - Parameters for submitting the audit review
     * @param {string} params.auditId - The unique identifier of the audit
     * @param {string} params.review - The review text provided by the user
     * @param {string} params.feedback - Additional feedback about the audit
     * @returns {AuditMetrics} Response containing details of the submitted audit review
     * @throws {Error} When the API request fails
     * @example
     * const [postAuditReview, { data, error, isLoading }] = usePostAuditReviewMutation();
     * postAuditReview({ auditId: '12345', review: 'Good audit', feedback: 'Well documented' });
     */

    postAuditReview: builder.mutation<
      AuditMetrics,
      {
        auditId: string;
        review: string;
        feedback: string;
        auditType?: string;
        accidental: boolean;
        abandoned: boolean;
        branding_damaged: boolean;
        running?: boolean;
        not_running?: boolean;
        minor_damage?: boolean;
        major_damage?: boolean;
        under_maintenance?: boolean;
      }
    >({
      query: ({
        auditId,
        feedback,
        review,
        auditType,
        accidental,
        abandoned,
        branding_damaged,
        running,
        not_running,
        minor_damage,
        major_damage,
        under_maintenance,
      }) => ({
        url: ROUTES.POST_AUDIT_REVIEW,
        method: 'POST',
        body: {
          auditId: auditId,
          review: review,
          feedback: feedback,
          auditType: auditType,
          accidental: accidental,
          abandoned: abandoned,
          branding_damaged: branding_damaged,
          running: running,
          not_running: not_running,
          minor_damage: minor_damage,
          major_damage: major_damage,
          under_maintenance: under_maintenance,
        },
        invalidatesTags: ['AuditDetails', 'AuditReview', 'Audits'],
      }),
    }),

    /**
     * Fetches dashboard analytics data including fleet size, vehicle counts, and other metrics
     * @returns {DashboardAnalyticsResponse} Dashboard analytics information
     * @throws {Error} When the API request fails
     * @example
     * const [fetchDashboardAnalytics, { data, error, isLoading }] = useDashboardAnalyticsMutation();
     * fetchDashboardAnalytics();
     */
    dashboardAnalytics: builder.mutation<DashboardAnalyticsResponse, void>({
      query: () => ({
        url: ROUTES.FETCH_DASHBOARD_ANALYTICS,
        method: 'GET',
      }),
    }),

    /**
     * Fetches RC Fitness data with filtering and pagination
     * @param {Object} params - Parameters for fetching RC Fitness data
     * @param {number} params.page - Page number for pagination
     * @param {number} params.limit - Number of items per page
     * @param {string[]} params.city - Array of city names to filter
     * @param {string[]} params.tranche - Array of tranche names to filter
     * @param {string[]} params.status - Array of status values to filter
     * @param {number[]} params.fleet_req_id - Array of fleet request IDs to filter
     * @param {number[]} params.ids - Array of vehicle model IDs to filter
     * @param {string} params.vehicle_category - Vehicle category filter
     * @param {number} params.cust_id - Customer ID to filter
     * @returns {any} RC Fitness data response
     * @throws {Error} When the API request fails
     * @example
     * const [fetchRCFitness, { data, error, isLoading }] = useFetchRCFitnessMutation();
     * fetchRCFitness({ page: 1, limit: 10, city: ['delhi'], tranche: ['t1'] });
     */
    fetchRCFitness: builder.mutation<
      any,
      {
        page: number;
        limit: number;
        city?: string[];
        tranche?: string[];
        status?: string[];
        fleet_req_id?: number[];
        ids?: number[];
        vehicle_category?: string;
        cust_id?: number | null;
      }
    >({
      query: (payload) => ({
        url: ROUTES.FETCH_RC_FITNESS,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['RCFitness'],
    }),

    /**
     * Fetches RC Fitness status counts
     * @param {any} payload - Filter payload (same format as fetchRCFitness)
     * @returns {any} RC Fitness status counts
     * @throws {Error} When the API request fails
     * @example
     * const [fetchRCFitnessCount, { data, error, isLoading }] = useFetchRCFitnessCountMutation();
     * fetchRCFitnessCount({ city: ['delhi'], tranche: ['t1'] });
     */
    fetchRCFitnessCount: builder.mutation<
      any,
      any
    >({
      query: (payload) => ({
        url: ROUTES.FETCH_RC_FITNESS_COUNT,
        method: 'POST',
        body: payload || {},
      }),
      invalidatesTags: ['RCFitness'],
    }),

    /**
     * Uploads RC Fitness renewal data
     * @param {Object} payload - Renewal data payload
     * @param {Array} payload.renewals - Array of renewal objects with reg_no and renewal_date
     * @returns {any} Upload response with success count and failed records
     * @throws {Error} When the API request fails
     * @example
     * const [uploadRCFitnessRenewal, { data, error, isLoading }] = useUploadRCFitnessRenewalMutation();
     * uploadRCFitnessRenewal({ renewals: [{ reg_no: "G0009", renewal_date: "2025-11-04" }] });
     */
    uploadRCFitnessRenewal: builder.mutation<
      any,
      {
        renewals: Array<{
          reg_no: string;
          renewal_date: string;
        }>;
      }
    >({
      query: (payload) => ({
        url: ROUTES.UPLOAD_RC_FITNESS_RENEWAL,
        method: 'POST',
        body: payload,
      }),
      invalidatesTags: ['RCFitness'],
    }),

    /**
     * Process battery analysis files and return the result as a blob
     * @param {FormData} formData - The form data containing the files
     * @param {number} bucketSize - SOC bucket size (sent as query param)
     * @returns {Blob} The processed file as a blob
     */
    processBatteryAnalysis: builder.mutation<Blob, { formData: FormData; bucketSize: number }>({
      query: ({ formData, bucketSize }) => ({
        url: `${ROUTES.PROCESS_BATTERY_ANALYSIS}?bucketSize=${encodeURIComponent(String(bucketSize))}`,
        method: 'POST',
        body: formData,
        responseHandler: (response) => response.blob(),
      }),
    }),
  }),
});

export const {
  useFetchAuditMetricsQuery,
  useFetchAllAuditsQuery,
  useFetchAllPdisQuery,
  useFetchInspectionsQuery,
  useFetchAuditDetailsQuery,
  useFetchPdiDetailsQuery,
  useFetchInspectionDetailsQuery,
  useAddCommentMutation,
  useGetAuditReviewQuery,
  useGetPdiReviewQuery,
  usePostAuditReviewMutation,
  useFetchTotalAuditsQuery,
  useDashboardAnalyticsMutation,
  useFetchRCFitnessMutation,
  useFetchRCFitnessCountMutation,
  useUploadRCFitnessRenewalMutation,
  useProcessBatteryAnalysisMutation,
} = nestApi;
