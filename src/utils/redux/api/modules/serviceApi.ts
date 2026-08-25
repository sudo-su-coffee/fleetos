import { buildCleanQueryString } from '@/utils/methods/methods';
import { nestApi } from '../nestService';

export interface ServiceGarage {
  servicegarageId: number;
  serviceGarageId: number;
  center_name: string;
  email: string;
  phone: string;
  serviceGarageName: string;
  city: string;
  pincode: string;
  address: string;
  vehicle_category: string;
  contact_person: string;
  status: number;
  total_vehicles: number;
  counts_by_type: {
    scheduledMaintenance: number;
    breakdown: number;
    accident: number;
  };
  created_date: string;
  modified_date: string;
}

export interface ServiceRequest {
  vehicleID: string;
  requestType: string;
  scheduleDate: string;
  contactNumber: string;
  vehicleStatus: string;
  serviceGarageId: string | number;
  remarks: string;
  contactName: string;
}

export interface CreateRefurbishmentServiceRequest {
  vehicleIds: string[];
  serviceGarageId?: number;
  requestType?: RequestType;
  scheduleDate?: string;
}

export interface ServiceRequestResponse {
  success: boolean;
  message: string;
  data: {
    success: boolean;
  };
}

export interface ServiceRequestCounts {
  inService: number;
  completed: number;
  due: number;
}

export interface ServiceGarageMeta {
  total: number;
  totalRows: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

export interface ServiceGarageResponse {
  data: {
    data: ServiceGarage[];
    meta: ServiceGarageMeta;
  };
}
export interface ServiceGarageOptionsResponse {
  data: ServiceGarage[];
  message: string;
}

export interface GetServiceGaragesPayload {
  limit: number;
  pageNo: number;
  search?: string;
  city?: string;
  vehicle_category?: string;
}

export interface ServiceGarageByIdResponse {
  data: ServiceGarage;
}
export interface GetServiceGaragesPayload {
  limit: number;
  pageNo: number;
  search?: string;
  city?: string;
  vehicle_category?: string;
}
type UpdateServiceGaragePayload = {
  serviceGarageId: number;
  vehicleId: string;
};

// Enums for better type safety
export enum RequestType {
  SCHEDULED_MAINTENANCE = 'scheduledMaintenance',
  UNSCHEDULED_MAINTENANCE = 'unscheduledMaintenance',
  ACCIDENT = 'accident',
  ROADSIDE_ASSISTANCE = 'roadsideAssistance',
  BREAKDOWN = 'breakdown',
  TICKET_SERVICE = 'ticketService',
  GENERAL_SERVICE = 'generalService',
  OTHER = 'other',
}

export enum VehicleStatus {
  FAULT = 'fault',
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  MAINTENANCE = 'maintenance',
  REPAIR = 'repair',
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export enum VehicleStatusType {
  REFURBISHMENT_PENDING = 'refurbishment-pending',
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  MAINTENANCE = 'maintenance',
  REPAIR = 'repair',
  DEPLOYED = 'deployed',
}

export enum AssetType {
  VEHICLE = 'vehicle',
  BATTERY = 'battery',
  CHARGER = 'charger',
}

export enum ImmobilizationStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  INACTIVE = 'inactive',
}

export enum VehicleCategory {
  TWO_HIGH = 'TWO_high',
  TWO_LOW = 'TWO_low',
  L5N = 'L5N',
  L7 = 'L7',
  N1 = 'N1',
  FOUR_WHEELER = 'Four_Wheeler',
  FOUR_WHEELER_CARGO = 'Four_Wheeler_Cargo',
}

// Nested interfaces for better organization
export interface VehicleModelDetails {
  model_name: string;
  vehicle_category: VehicleCategory;
  manufacturer_name: string;
}

export interface CustomerDetails {
  cust_id: number;
  org_name: string;
  contact_name?: string;
  contact_number?: string;
  email?: string;
}

export interface FleetRequestDetails {
  fleet_req_id: number;
  request_id: string;
  tranche?: string;
  status?: string;
}

export interface VehicleStockMst {
  vehicle_id: string;
  reg_no: string;
  city: string;
  model_id: number;
  mfg_year: number;
  ex_showroom_price: number | null;
  hypotecation: string | null;
  insurer: string | null;
  insurance_policy_no: string | null;
  insurance_validity: string | null;
  insurance_coverage: string | null;
  insured_value: number | null;
  insurance_premium: number | null;
  chasis_no: string | null;
  battery_serial_no_1: string | null;
  battery_serial_no_2: string | null;
  battery_serial_no_3: string | null;
  battery_make: string | null;
  battery_capacity: number | null;
  battery_connector_type: string | null;
  motor_serial_no: string | null;
  controller_no: string | null;
  surepassValidation: boolean | null;
  charger_Id: string | null;
  charger_rating: string | null;
  rto: string | null;
  iot_sNumber: string | null;
  m2msim_no: string | null;
  sim_id: string | null;
  imsi_no: string | null;
  warehouse_address: string | null;
  status: VehicleStatusType;
  created_date: string;
  modified_date: string;
  fleet_req_id: number | null;
  cust_id: number | null;
  customer_name: string | null;
  lease_start_date: string | null;
  dealer_name: string | null;
  liability_cover_end_date: string | null;
  liability_cover_start_date: string | null;
  own_damage_end_date: string | null;
  own_damage_start_date: string | null;
  additional_fields: Record<string, any> | null;
  onboarding_date: string | null;
  date_of_deployment: string | null;
  challan_api_hit_date: string | null;
  source: string | null;
  immobilization_status: ImmobilizationStatus;
  asset_type: AssetType;
  asset_category: string | null;
  battery_details: Record<string, any> | null;
  hub_id: number | null;
  is_deleted: boolean;
  deliveryChallanDetailsId: number | null;
  vehicleModelDetails: VehicleModelDetails;
  customerDetails: CustomerDetails | null;
  fleetRequestDetails: FleetRequestDetails | null;
}

export interface ServiceRequestItem {
  requestID: number;
  cust_id: number | null;
  vehicleID: string;
  requestType: RequestType;
  pincode: string | null;
  scheduleDate: string;
  resolutionDate: string | null;
  contactName: string;
  contactNumber: string;
  vehicleStatus: VehicleStatus;
  createdAt: string;
  modifiedDate: string;
  paymentStatus: PaymentStatus;
  amount: number;
  report: string | null;
  remarks: string | null;
  isResolved: boolean;
  serviceGarageId: number;
  additionalDetails: Record<string, any> | null;
  totalOdometer: number | null;
  raisedBy: string;
  voiceNote: string | null;
  oemServiceId: string | null;
  batteryCapacity: number | null;
  batteryHealthCondition: string | null;
  dealerName: string | null;
  serviceStatus: string | null;
  vehicleStockMst: VehicleStockMst;
  serviceGarage: ServiceGarage;
  customerDetails: CustomerDetails | null;
}
export interface GetServiceRequestsResponse {
  data: {
    serviceRequests: ServiceRequestItem[];
    pagination: {
      page: number;
      totalPages: number;
      nextPage: number | null;
      limit: number;
      total: number;
    };
  };
  message: string;
  status: string;
  statusCode: number;
}

export interface GetServiceRequestsPayload {
  limit: number;
  page: number;
  // sortField?: string;
  // order?: string;
  is_resolved?: boolean;
  vehicle_number?: string;
  model_id?: number[]; //multi
  city?: string;
  tranche?: string;
  fleet_req_id?: number;
  cust_id?: number;
  request_type?: string;
  vehicle_category?: string;
}

const ROUTES = {
  GET_SERVICE_GARAGES: '/vehicle/service-garage/all',
  UPDATE_SERVICE_GARAGES: '/vehicle/service-garage/update',
  GET_SERVICE_GARAGE_COUNTS: '/vehicle/service/garage-counts',
  GET_SERVICE_REQUEST_LISTING: '/vehicle/service/request-listing',
  GET_SERVICE_REQUEST_COUNTS: '/vehicle/service/request-counts',
  GET_SERVICE_GARAGES_OPTIONS: '/vehicle/service-garage/options',
  CREATE_SERVICE_REQUEST: '/alerts/service/create-request',
  CREATE_REFURBISHMENT_SERVICE_REQUEST: '/vehicle/state-machine/refurbishment-pending',
  UPLOAD_SERVICE_GARAGE: '/vehicle/service-garage/bulk-upload',
  FETCH_SERVICE_GARAGE_BY_ID: '/vehicle/service-garage/byid/:id',
  GET_SERVICE_REQUESTS: '/alerts/service/get-service-requests',
};

export const serviceApi = nestApi.injectEndpoints({
  endpoints: (builder) => ({
    getServiceGarages: builder.query<ServiceGarageResponse, GetServiceGaragesPayload>({
      query: (params) => {
        const queryString = buildCleanQueryString(params);
        return `${ROUTES.GET_SERVICE_GARAGES}?${queryString}`;
      },
      providesTags: ['ServiceGarages'],
    }),
    getServiceGaragesOptions: builder.query<ServiceGarageOptionsResponse, GetServiceGaragesPayload>({
      query: (params) => ({
        url: ROUTES.GET_SERVICE_GARAGES_OPTIONS,
        method: 'GET',
        params,
      }),
      providesTags: [],
    }),
    getServiceGarageCounts: builder.query<ServiceRequestCounts, void>({
      query: () => ({
        url: ROUTES.GET_SERVICE_GARAGE_COUNTS,
        method: 'GET',
      }),
      providesTags: ['ServiceGarages'],
    }),

    getServiceRequestListing: builder.query<
      ServiceRequestResponse,
      {
        limit: number;
        page_no: number;
        sortField?: string;
        order?: string;
        cust_id?: number;
        start_date?: string;
        end_date?: string;
        request_type?: string;
        vehicle_status?: string;
        raised_by?: string;
      }
    >({
      query: (params) => ({
        url: ROUTES.GET_SERVICE_REQUEST_LISTING,
        method: 'GET',
        params,
      }),
      providesTags: ['ServiceRequests'],
    }),

    getServiceRequestCounts: builder.query<ServiceRequestCounts, void>({
      query: () => ({
        url: ROUTES.GET_SERVICE_REQUEST_COUNTS,
        method: 'GET',
      }),
      providesTags: ['ServiceRequestCounts'],
    }),

    createServiceRequest: builder.mutation<ServiceRequestResponse, ServiceRequest>({
      query: (data) => ({
        url: ROUTES.CREATE_SERVICE_REQUEST,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['ServiceRequests'],
    }),

    createRefurbishmentServiceRequest: builder.mutation<
      ServiceRequestResponse,
      CreateRefurbishmentServiceRequest
    >({
      query: (data) => ({
        url: ROUTES.CREATE_REFURBISHMENT_SERVICE_REQUEST,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['ServiceRequests'],
    }),

    uploadServiceGarage: builder.mutation<ServiceRequestResponse, FormData>({
      query: (data) => ({
        url: ROUTES.UPLOAD_SERVICE_GARAGE,
        method: 'POST',
        body: data,
        formData: true,
      }),
      invalidatesTags: ['ServiceGarages'],
    }),
    updateServiceGarage: builder.mutation<ServiceRequestResponse, UpdateServiceGaragePayload>({
      query: (data) => ({
        url: ROUTES.UPDATE_SERVICE_GARAGES,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['ServiceGarages'],
    }),

    fetchServiceGarageById: builder.query<ServiceGarageByIdResponse, string>({
      query: (id) => ROUTES.FETCH_SERVICE_GARAGE_BY_ID.replace(':id', id),
    }),

    getServiceRequests: builder.query<GetServiceRequestsResponse, GetServiceRequestsPayload>({
      query: (params) => ({
        url: ROUTES.GET_SERVICE_REQUESTS,
        method: 'GET',
        params,
      }),
    }),
  }),
});

export const {
  useGetServiceGaragesQuery,
  useGetServiceGaragesOptionsQuery,
  useGetServiceGarageCountsQuery,
  useGetServiceRequestListingQuery,
  useGetServiceRequestCountsQuery,
  useCreateServiceRequestMutation,
  useCreateRefurbishmentServiceRequestMutation,
  useUploadServiceGarageMutation,
  useUpdateServiceGarageMutation,
  useFetchServiceGarageByIdQuery,
  useGetServiceRequestsQuery,
} = serviceApi;
