import {
  AdminLegacyPermissionResponse,
  AuditorsResponse,
  CitiesResponse,
  CreateFleetOSAdminPayload,
  CreateFleetOSAdminResponse,
  CreateMyFleetParentChildPayload,
  CreateMyFleetParentChildResponse,
  CreateUpdateAccessPayload,
  CreateUpdateAccessResponse,
  FleetOSAdminsResponse,
  FleetOSAllCitiesResponse,
  FleetOSAllFleetsResponse,
  FleetOSLendersResponse,
  FleetOSMakeAndModelResponse,
  FleetOSVehicleParams,
  FleetOSVehiclesResponse,
  GetAccessPermissionParams,
  GetAccessPermissionResponse,
  ModelsResponse,
  ParentUsersResponse,
  SearchChildCustomersParams,
  SearchChildCustomersResponse
} from '../interfaces/api_interface';
import { nestApi } from '../nestService';

enum ROUTES {
  PARENT_USERS = '/auth/uam/parent-users',
  PARENT_CITIES = '/vehicle/filter/customer-cities',
  PARENT_MODELS = '/vehicle/filter/all-models',
  FLEETOS_ADMINS = '/auth/uam/users',
  FLEETOS_LENDERS = '/vehicle/filter/all-lender-for-admin',
  FLEETOS_VEHICLES = '/vehicle/filter/all-vehicle-for-admin',
  FLEETOS_ALL_CITIES = '/vehicle/filter/all-cities-for-admin',
  FLEETOS_ALL_FLEETS = '/vehicle/filter/all-fleet-for-admin',
  FLEETOS_MAKE_AND_MODEL = '/vehicle/filter/all-models-for-admin',
  CREATE_FLEETOS_ADMIN = '/auth/uam/create-admin',
  CREATE_CHILD_CUSTOMER = '/auth/user-management/create-child-customer',
  SEARCH_CHILD_CUSTOMERS = '/auth/user-management/get-child-customers',
  ACCESS_PERMISSION = '/auth/permission',
  ADMIN_LEGACY_PERMISSION = '/auth/uam/users',
  ROLE_BASED_USERS = '/auth/uam/role-based-users',
}

export const uamApi = nestApi.injectEndpoints({
  endpoints: (builder) => ({
    getMyFleetParents: builder.mutation<ParentUsersResponse, void>({
      query: () => ({
        url: ROUTES.PARENT_USERS,
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      }),
    }),

    getMyFleetParentCities: builder.query<CitiesResponse, { parent_id: number }>({
      query: (params) => ({
        url: `${ROUTES.PARENT_CITIES}?parent_id=${params.parent_id}`,
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      }),
    }),

    getMyFleetParentModels: builder.query<ModelsResponse, { parent_id: number }>({
      query: (params) => ({
        url: `${ROUTES.PARENT_MODELS}?parent_id=${params.parent_id}`,
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      }),
    }),

    getFleetOSAdmins: builder.mutation<FleetOSAdminsResponse, void>({
      query: () => ({
        url: ROUTES.FLEETOS_ADMINS,
        method: 'GET',
        headers: {
          'Accept': 'application/json, text/plain, */*',
        },
      }),
    }),

    getFleetOSLenders: builder.mutation<FleetOSLendersResponse, { cities?: string }>({
      query: (params) => {
        let url: string = ROUTES.FLEETOS_LENDERS;
        if (params && params.cities) {
          url += `?cities=${encodeURIComponent(params.cities)}`;
        }
        return {
          url,
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        };
      },
    }),

    getFleetOSVehiclesBasedOnCityAndModel: builder.mutation<FleetOSVehiclesResponse, FleetOSVehicleParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        queryParams.append('model_id', params.model_id);
        queryParams.append('cities', params.cities);
        if (params.lender_name) {
          const lenderNames = Array.isArray(params.lender_name)
            ? params.lender_name.join(',')
            : String(params.lender_name);
          queryParams.set('lender_name', lenderNames);
        }
        if (params.fleet_id) {
          const fleetIds = Array.isArray(params.fleet_id)
            ? params.fleet_id.join(',')
            : String(params.fleet_id);
          queryParams.set('fleet_id', fleetIds);
        }
        return {
          url: `${ROUTES.FLEETOS_VEHICLES}?${queryParams.toString()}`,
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        };
      },
    }),

    getFleetOSAllCities: builder.mutation<FleetOSAllCitiesResponse, void>({
      query: () => ({
        url: ROUTES.FLEETOS_ALL_CITIES,
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      }),
    }),

    getFleetOSAllFleets: builder.mutation<FleetOSAllFleetsResponse, { cities?: string }>({
      query: (params) => {
        let url: string = ROUTES.FLEETOS_ALL_FLEETS;
        if (params && params.cities) {
          url += `?cities=${encodeURIComponent(params.cities)}`;
        }
        return {
          url,
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        };
      },
    }),

    getFleetOSMakeAndModel: builder.mutation<FleetOSMakeAndModelResponse, { cities?: string }>({
      query: (params) => {
        let url: string = ROUTES.FLEETOS_MAKE_AND_MODEL;
        if (params && params.cities) {
          url += `?cities=${encodeURIComponent(params.cities)}`;
        }
        return {
          url,
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        };
      },
    }),

    createFleetOSAdmin: builder.mutation<CreateFleetOSAdminResponse, CreateFleetOSAdminPayload>({
      query: (payload) => ({
        url: ROUTES.CREATE_FLEETOS_ADMIN,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: payload,
      }),
    }),

    searchMyFleetChild: builder.mutation<SearchChildCustomersResponse, SearchChildCustomersParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        queryParams.append('parent_id', params.parent_id.toString());
        if (params.search) {
          queryParams.append('search', params.search);
        }
        
        return {
          url: `${ROUTES.SEARCH_CHILD_CUSTOMERS}?${queryParams.toString()}`,
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        };
      },
    }),

    createUpdateAccessJSON: builder.mutation<CreateUpdateAccessResponse, CreateUpdateAccessPayload>({
      query: (payload) => ({
        url: ROUTES.ACCESS_PERMISSION,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: payload,
      }),
    }),

    getAccessJSON: builder.mutation<GetAccessPermissionResponse, GetAccessPermissionParams>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        queryParams.append('email', params.email);
        if (params.clearCache === true) {
          queryParams.append('clearCache', 'true');
        }
        return {
          url: `${ROUTES.ACCESS_PERMISSION}?${queryParams.toString()}`,
          method: 'GET',
          headers: {
            'Accept': 'application/json',
          },
        };
      },
    }),

    getMyFleetParentChild: builder.mutation<SearchChildCustomersResponse, { parent_id: number }>({
      query: (params) => ({
        url: `${ROUTES.SEARCH_CHILD_CUSTOMERS}?parent_id=${params.parent_id}`,
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      }),
    }),

    createMyFleetParentChild: builder.mutation<CreateMyFleetParentChildResponse, CreateMyFleetParentChildPayload>({
      query: (payload) => ({
        url: ROUTES.CREATE_CHILD_CUSTOMER,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: payload,
      }),
    }),

    getAdminLegacyPermissionAndRole: builder.mutation<AdminLegacyPermissionResponse, string>({
      query: (email) => ({
        url: `${ROUTES.ADMIN_LEGACY_PERMISSION}/${email}`,
        method: 'GET',
        headers: {
          'Accept': 'application/json, text/plain, */*',
        },
      }),
    }),

    getRoleBasedUsers: builder.mutation<AuditorsResponse, { roleId: number }>({
      query: (params) => ({
        url: `${ROUTES.ROLE_BASED_USERS}?roleId=${params.roleId}`,
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      }),
    }),
  }),
});

export const { 
  useGetMyFleetParentsMutation,
  useGetMyFleetParentCitiesQuery,
  useGetMyFleetParentModelsQuery,
  useGetFleetOSAdminsMutation,
  useGetFleetOSLendersMutation,
  useGetFleetOSVehiclesBasedOnCityAndModelMutation,
  useGetFleetOSAllCitiesMutation,
  useGetFleetOSAllFleetsMutation,
  useGetFleetOSMakeAndModelMutation,
  useCreateFleetOSAdminMutation,
  useSearchMyFleetChildMutation,
  useCreateUpdateAccessJSONMutation,
  useGetAccessJSONMutation,
  useGetMyFleetParentChildMutation,
  useCreateMyFleetParentChildMutation,
  useGetAdminLegacyPermissionAndRoleMutation,
  useGetRoleBasedUsersMutation,
} = uamApi; 