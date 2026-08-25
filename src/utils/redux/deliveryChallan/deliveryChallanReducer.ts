import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { axiosService, nestService } from '../../api/axios';
import { Option } from '../slices/audit';
import { buildCleanQueryString } from '../../methods/methods';
import { RecoveryConnectionStatus } from '@/pages/DeliveryChalan/RRR/components/RecoveryVehicles/Recover';

// Improved type definitions
interface Device {
  imei: string;
  m2msim_no: string | null;
  device_type: string;
  vehicle_id: string | null;
  sim_id: string | null;
  msisdn_no: string | null;
  imsi_no: string | null;
  vehicle_name: string;
  warehouse_address: string | null;
  uploaded_at: string;
  assigned: boolean;
  connected: boolean;
}

interface Pagination {
  page: number;
  total_count: number;
  page_size: number;
}

interface DataResponse<T> {
  data: {
    devices: T[];
    meta_data: Pagination;
  };
}
interface IRepossessedVehicle {
  meta: {
    page: number;
    totalPages: number | null;
    nextPage: number;
    limit: number;
    total: number;
    overAllMetaData?: {
      recovery?: {
        connected: number | null;
        disconnected: number | null;
        all: number;
        exempted: number | null;
      };
      repossessed?: {
        connected: number | null;
        disconnected: number | null;
        all: number;
      };
      "refurbishment-pending"?: {
        connected: number | null;
        disconnected: number | null;
        all: number;
      };
      refurbished?: {
        connected: number | null;
        disconnected: number | null;
        all: number;
      };
    };
  };
  data: any[];
}

interface Organization {
  id: number;
  organizationName: string;
  organizationId: string;
}

interface SelectedOrganization {
  rediness_date: string;
  signed_on_date: string;
  address: any[];
  customer_email: string;
}
interface Ir3Process {
  vehicleResetLoading: boolean;
  error: any;
}

interface IMoveToUnallocated {
  isLoading: boolean;
  error: any;
}
export interface IRRRFilter {
  vehicleCategory?: Option[];
  vehicleModelAndMake?: Option[];
  city?: Option[];
  assignee?: Option[];
  customer?: Option[];
  tranche?: Option[];
  serviceCenter?: Option[];
  search?: string;
  orderBy?: 'asc' | 'desc';
  sortBy?: 'modified_date' | '';
  vehicleOem?: Option[];
  globalSearch?: string;
  businessCategory?: Option[];
}

interface InitialState {
  isReuploading: boolean;
  toggleWarningModal: boolean;
  zoopFetching: boolean;
  zoopVehicle: any[];
  zoopInitiated: boolean;
  zoopError: boolean;
  zoopErrorData: any;
  isFetchZoomData: boolean;
  zoopPayloadData: any[];
  deliverToAlt: DataResponse<Device>;
  deliverToAltExcel: DataResponse<Device>;
  iotConnectivityData: DataResponse<Device>;
  iotConnectivityExcelData: DataResponse<Device>;
  loading: boolean;
  error: string | null;
  organization: Organization[];
  formateOrganization: Array<{ label: string; value: string; id: number }>;
  selectedOrganization: SelectedOrganization;
  selectedOrganizationLoading: boolean;
  generateInvoiceLoading: boolean;
  r3Process: Ir3Process;
  repossessedVehicle: IRepossessedVehicle;
  repossessedVehicleLoading: boolean;

  refurbishedVehicle: IRepossessedVehicle;
  refurbishedVehicleLoading: boolean;

  refurbishmentVehicle: IRepossessedVehicle;
  refurbishmentVehicleLoading: boolean;

  recoveredVehicle: IRepossessedVehicle;
  recoveredVehicleLoading: boolean;

  exportRecoverData: any;
  exportRecoveredVehicleLoading: boolean;

  moveToUnallocatedVehicle: IMoveToUnallocated;

  RRRFilter: IRRRFilter;
  toggleRRRFilter: boolean;
  RRRFilterType: 'recovery' | 'repossessed' | 'refurbishment-pending' | 'refurbished' | '';
  bulkAllocateVehicleLoading: boolean;
  recoveryIotConnection: RecoveryConnectionStatus
  iotConnected?: number | null
}

// Simplified initial state with reusable empty data response
const emptyDataResponse: DataResponse<Device> = {
  data: {
    devices: [],
    meta_data: {
      page: 1,
      total_count: 0,
      page_size: 10,
    },
  },
};

const initialState: InitialState = {
  isReuploading: false,
  toggleWarningModal: false,
  zoopFetching: false,
  zoopVehicle: [
    { vehicle_id: '123456789', rc_number: 'RC-001' },
    { vehicle_id: '97985798', rc_number: 'RC-003' },
  ],
  zoopInitiated: false,
  zoopError: false,
  zoopErrorData: null,
  isFetchZoomData: false,
  zoopPayloadData: [],
  deliverToAlt: emptyDataResponse,
  deliverToAltExcel: emptyDataResponse,
  iotConnectivityData: emptyDataResponse,
  iotConnectivityExcelData: emptyDataResponse,
  loading: false,
  error: null,
  organization: [],
  formateOrganization: [],
  selectedOrganization: {
    rediness_date: '',
    signed_on_date: '',
    address: [],
    customer_email: '',
  },
  selectedOrganizationLoading: false,
  generateInvoiceLoading: false,
  r3Process: {
    vehicleResetLoading: false,
    error: '',
  },
  repossessedVehicle: {
    meta: {
      page: 1,
      totalPages: null,
      nextPage: 1,
      limit: 10,
      total: 0,
    },
    data: [],
  },
  repossessedVehicleLoading: false,
  refurbishedVehicle: {
    meta: {
      page: 1,
      totalPages: null,
      nextPage: 1,
      limit: 10,
      total: 0,
    },
    data: [],
  },
  refurbishedVehicleLoading: false,
  refurbishmentVehicle: {
    meta: {
      page: 1,
      totalPages: null,
      nextPage: 1,
      limit: 10,
      total: 0,
    },
    data: [],
  },
  recoveredVehicle: {
    meta: {
      page: 1,
      totalPages: null,
      nextPage: 1,
      limit: 10,
      total: 0,
    },
    data: [],
  },
  recoveredVehicleLoading: false,
  refurbishmentVehicleLoading: false,
  RRRFilter: {
    vehicleCategory: undefined,
    vehicleModelAndMake: undefined,
    city: undefined,
    assignee: undefined,
    customer: undefined,
    tranche: undefined,
    serviceCenter: undefined,
    search: '',
    orderBy: 'desc',
    sortBy: 'modified_date',
    vehicleOem: undefined,
    globalSearch: undefined,
    businessCategory: undefined,
  },
  iotConnected:null,
  RRRFilterType: '',
  recoveryIotConnection : 'all',
  moveToUnallocatedVehicle: {
    isLoading: false,
    error: '',
  },
  exportRecoverData: {},
  exportRecoveredVehicleLoading: false,
  toggleRRRFilter: false,
  bulkAllocateVehicleLoading :false
};

// Consolidated API call creator
const createApiCall = (endpoint: string) => {
  return async (data: any, { rejectWithValue }: any) => {
    try {
      const response = await axiosService.post(endpoint, data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  };
};

// Simplified thunk creators
export const iotConnectivityAsync = createAsyncThunk(
  'deliveryChallan/iotConnectivity',
  createApiCall('iot/get-all-devices'),
);

export const iotConnectivityAsyncForDownload = createAsyncThunk(
  'deliveryChallan/iotConnectivityExcelData',
  createApiCall('iot/get-all-devices'),
);

export const deliverToAltVehicleAsync = createAsyncThunk(
  'deliveryChallan/deliverToAlt',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await axiosService.post('delivery-challan/vehicle-management/allocated', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
export const deliverToAltVehicleAsyncForExcel = createAsyncThunk(
  'deliveryChallan/deliverToAltExcel',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await axiosService.post('delivery-challan/vehicle-management/allocated', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchingOrganization = createAsyncThunk('deliveryChallan/fetchingOrganization', async () => {
  try {
    const response = await axiosService.get('delivery-challan/zoho/organization');
    return response?.data?.data;
  } catch (error: any) {
    return error.response?.data || error.message;
  }
});
//  post fetchSelectedOrganization
export const fetchSelectedOrganization = createAsyncThunk(
  'deliveryChallan/fetchSelectedOrganization',
  async (data: { chassis_number: string[]; zohoOrganizationId: string | number }) => {
    try {
      const response = await axiosService.post('delivery-challan/zoho/items-select', data);
      return response?.data?.data;
    } catch (error: any) {
      return error.response?.data || error.message;
    }
  },
);

export const creatingInvoice = createAsyncThunk(
  'deliveryChallan/generateInvoice',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await axiosService.post('delivery-challan/zoho/recurring-invoice', data);
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const fetchingZoomData = createAsyncThunk(
  'deliveryChallan/zoopVehicle',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await nestService.post('vehicle/vehicles/get-updated-info', {
        registrationNumbers: [...data],
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
// repossessVehicle
export const R3VehicleAssignment = createAsyncThunk(
  'deliveryChallan/R3VehicleAssignment',
  async (data: any, { rejectWithValue }) => {
    try {
      const response = await nestService.post(`vehicle/state-machine/${data.type}`, {
        vehicleIds: [...data.vehicleIds],
      });
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const repossessedVehicleAsync = createAsyncThunk(
  'deliveryChallan/repossessedVehicleAsync',
  async (data: any, { rejectWithValue }) => {
    try {
      const queryString = buildCleanQueryString(data);
      const url = `vehicles/all?${queryString}`;

      const response = await nestService.get(url);

      return response.data?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
export const refurbishedVehicleAsync = createAsyncThunk(
  'deliveryChallan/refurbishedVehicleAsync',
  async (data: any, { rejectWithValue }) => {
    try {
      const queryString = buildCleanQueryString(data);
      const url = `vehicles/all?${queryString}`;

      const response = await nestService.get(url);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
export const refurbishmentVehicleAsync = createAsyncThunk(
  'deliveryChallan/refurbishmentVehicleAsync',
  async (data: any, { rejectWithValue }) => {
    try {
      const queryString = buildCleanQueryString(data);
      const url = `vehicles/all?${queryString}`;

      const response = await nestService.get(url);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const moveTheVehicleToUnallocated = createAsyncThunk(
  'deliveryChallan/moveToUnallocated',
  async (data: any, { rejectWithValue }) => {
    try {
      // Construct the final URL
      const response = await nestService.post(`vehicle/state-machine/unallocate`, data);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
export const recoveredVehicleAsync = createAsyncThunk(
  'deliveryChallan/recoveredVehicleAsync',
  async (data: any, { rejectWithValue }) => {
    try {
      const queryString = buildCleanQueryString(data);
      const url = `vehicles/all?${queryString}`;

      const response = await nestService.get(url);
      // console.log(response.data.data);
      return response.data?.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const exportRRRRVehicles = createAsyncThunk(
  'deliveryChallan/exportRRRRVehicles',
  async (data: any, { rejectWithValue }) => {
    try {
      // Dynamically filter out empty, undefined, or null values
      const params = new URLSearchParams(
        Object.fromEntries(
          Object.entries(data)
            .filter(([_, value]) => value !== undefined && value !== null && value !== '')
            .map(([key, value]) => [key, String(value)]), // Ensure all values are strings
        ),
      );

      // Construct the final URL
      const url = `${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await nestService.get(`vehicles/all${url}&orderBy=desc&sortBy=modified_date`);
      return response.data.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

export const bulkAllocateVehicleAsync = createAsyncThunk(
  'deliveryChallan/bulkAllocateVehicleAsync',
  async (data: { vehicle_id: string[]; tranche: string }, { rejectWithValue }) => {
    try {
      const response = await axiosService.post('delivery-challan/unallocated/allocated', data);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

const deliveryChallanSlice = createSlice({
  name: 'deliveryChallan',
  initialState,
  reducers: {
    canReupload: (state, action: PayloadAction<boolean>) => {
      state.isReuploading = action.payload;
    },
    openWarningModal: (state, action: PayloadAction<boolean>) => {
      state.toggleWarningModal = action.payload;
    },

    makeAPayloadForZoop: (state, action: PayloadAction<any>) => {
      state.zoopPayloadData = action.payload ?? [];
    },
    closeFetchData: (state, action: PayloadAction<boolean>) => {
      state.toggleWarningModal = false;
      state.zoopFetching = false;
      state.isFetchZoomData = false;
    },
    zoopInitiatedToggle: (state, action: PayloadAction<boolean>) => {
      state.zoopInitiated = action.payload;
    },
    zoopFetchingSimulation: (state, action: PayloadAction<boolean>) => {
      state.zoopFetching = action.payload;
      state.toggleWarningModal = action.payload;
      state.zoopError = false;
      state.zoopVehicle = [];
    },

    removeError: (state) => {
      state.r3Process.error = null;
      state.moveToUnallocatedVehicle.error = null;
    },
    setRRRFilter: (state, action: PayloadAction<IRRRFilter>) => {
      state.RRRFilter = action.payload;
    },
    resetRRRFilter: (state) => {
      state.RRRFilter = initialState.RRRFilter;
    },
    setToggleRRRFilter: (state, action: PayloadAction<boolean>) => {
      state.toggleRRRFilter = action.payload;
    },
    setRRRFilterType: (state, action: PayloadAction<'recovery' | 'repossessed' | 'refurbishment-pending' | 'refurbished' | ''>) => {
      state.RRRFilterType = action.payload;
    },
    setRecoveryConnection: (state, action: PayloadAction<RecoveryConnectionStatus>) => {
      state.recoveryIotConnection = action.payload;
    },
    setIotConnectivityFilter: (state, action: PayloadAction<number | null>) => {
      state.iotConnected= action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(iotConnectivityAsync.pending, (state) => {
        state.loading = true;
        state.error = null; // Clear error state on new request
      })
      .addCase(iotConnectivityAsync.fulfilled, (state, action: PayloadAction<DataResponse<Device>>) => {
        state.iotConnectivityData = action.payload;
        state.loading = false;
      })
      .addCase(iotConnectivityAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string; // Set error message
        state.iotConnectivityData = emptyDataResponse;
      })
      .addCase(deliverToAltVehicleAsync.pending, (state) => {
        state.loading = true;
        state.error = null; // Clear error state on new request
      })
      .addCase(deliverToAltVehicleAsync.fulfilled, (state, action: PayloadAction<DataResponse<Device>>) => {
        state.deliverToAlt = action.payload;
        state.loading = false;
      })
      .addCase(deliverToAltVehicleAsync.rejected, (state, action) => {
        state.loading = false;
        state.deliverToAlt = emptyDataResponse;
      })
      .addCase(deliverToAltVehicleAsyncForExcel.pending, (state) => {
        state.error = null; // Clear error state on new request
      })
      .addCase(
        deliverToAltVehicleAsyncForExcel.fulfilled,
        (state, action: PayloadAction<DataResponse<Device>>) => {
          state.deliverToAltExcel = action.payload;
        },
      )
      .addCase(deliverToAltVehicleAsyncForExcel.rejected, (state, action) => {
        state.deliverToAltExcel = emptyDataResponse;
      })
      .addCase(fetchingOrganization.pending, (state) => {
        state.loading = true;
        state.error = null; // Clear error state on new request
      })
      .addCase(fetchingOrganization.fulfilled, (state, action: PayloadAction<any>) => {
        state.organization = action.payload;
        // [  {
        //     "id": 1,
        //     "organizationName": "ALT NRG",
        //     "organizationId": "60005366593"
        // }]
        state.formateOrganization = action.payload.map((item: any) => ({
          label: item.organizationName,
          value: item.organizationId,
          id: item.id,
        }));
        state.loading = false;
      })
      .addCase(fetchingOrganization.rejected, (state, action) => {
        state.loading = false;
        state.organization = initialState.organization;
      })

      .addCase(fetchSelectedOrganization.pending, (state) => {
        state.selectedOrganizationLoading = true;
        state.error = null; // Clear error state on new request
      })
      .addCase(fetchSelectedOrganization.fulfilled, (state, action: PayloadAction<any>) => {
        state.selectedOrganization = action.payload;
        state.selectedOrganizationLoading = false;
      })
      .addCase(fetchSelectedOrganization.rejected, (state, action) => {
        state.selectedOrganizationLoading = false;
        state.selectedOrganization = initialState.selectedOrganization;
      })

      .addCase(creatingInvoice.pending, (state) => {
        state.generateInvoiceLoading = true;
        state.error = null; // Clear error state on new request
      })
      .addCase(creatingInvoice.fulfilled, (state, action: PayloadAction<any>) => {
        state.generateInvoiceLoading = false;
      })
      .addCase(creatingInvoice.rejected, (state, action) => {
        state.generateInvoiceLoading = false;
      })
      .addCase(iotConnectivityAsyncForDownload.pending, (state) => {
        state.error = null; // Clear error state on new request
      })
      .addCase(
        iotConnectivityAsyncForDownload.fulfilled,
        (state, action: PayloadAction<DataResponse<Device>>) => {
          state.iotConnectivityExcelData = action.payload;
        },
      )
      .addCase(iotConnectivityAsyncForDownload.rejected, (state, action) => {
        state.error = action.payload as string; // Set error message
        state.iotConnectivityExcelData = emptyDataResponse;
      })
      .addCase(fetchingZoomData.pending, (state, action) => {})
      .addCase(fetchingZoomData.fulfilled, (state, action) => {
        state.zoopFetching = false;
        state.isFetchZoomData = true;
        state.zoopVehicle = action.payload ?? [];
        state.zoopInitiated = false;
      })
      .addCase(fetchingZoomData.rejected, (state, action) => {
        state.zoopFetching = true;
        state.isFetchZoomData = false;
        state.error = action.payload as string;
        state.zoopErrorData = action.payload;
        state.zoopVehicle = [];
        state.zoopError = true;
      })
      .addCase(R3VehicleAssignment.pending, (state, action) => {
        state.r3Process.vehicleResetLoading = true;
        state.r3Process.error = null;
      })
      .addCase(R3VehicleAssignment.fulfilled, (state, action) => {
        state.r3Process.vehicleResetLoading = false;
      })
      .addCase(R3VehicleAssignment.rejected, (state, action) => {
        state.r3Process.vehicleResetLoading = false;
        state.r3Process.error = action.payload as string;
      })
      .addCase(repossessedVehicleAsync.pending, (state, action) => {
        state.repossessedVehicleLoading = true;
      })
      .addCase(repossessedVehicleAsync.fulfilled, (state, action) => {
        state.repossessedVehicleLoading = false;
        state.repossessedVehicle = action.payload;
      })
      .addCase(repossessedVehicleAsync.rejected, (state, action) => {
        state.repossessedVehicleLoading = false;
      })
      .addCase(refurbishedVehicleAsync.pending, (state, action) => {
        state.refurbishedVehicleLoading = true;
      })
      .addCase(refurbishedVehicleAsync.fulfilled, (state, action) => {
        state.refurbishedVehicleLoading = false;
        state.refurbishedVehicle = action.payload;
      })
      .addCase(refurbishedVehicleAsync.rejected, (state, action) => {
        state.refurbishedVehicleLoading = false;
      })
      .addCase(refurbishmentVehicleAsync.pending, (state, action) => {
        state.refurbishmentVehicleLoading = true;
      })
      .addCase(refurbishmentVehicleAsync.fulfilled, (state, action) => {
        state.refurbishmentVehicleLoading = false;
        state.refurbishmentVehicle = action.payload;
      })
      .addCase(refurbishmentVehicleAsync.rejected, (state, action) => {
        state.refurbishmentVehicleLoading = false;
      })
      .addCase(moveTheVehicleToUnallocated.pending, (state, action) => {
        state.moveToUnallocatedVehicle.isLoading = true;
        state.moveToUnallocatedVehicle.error = '';
      })
      .addCase(moveTheVehicleToUnallocated.fulfilled, (state, action) => {
        state.moveToUnallocatedVehicle.isLoading = false;
      })
      .addCase(moveTheVehicleToUnallocated.rejected, (state, action) => {
        state.moveToUnallocatedVehicle.isLoading = false;
        // state.moveToUnallocatedVehicle.error = '';
      })
      .addCase(recoveredVehicleAsync.pending, (state, action) => {
        state.recoveredVehicleLoading = true;
      })
      .addCase(recoveredVehicleAsync.fulfilled, (state, action) => {
        state.recoveredVehicleLoading = false;
        state.recoveredVehicle = action.payload;
      })
      .addCase(recoveredVehicleAsync.rejected, (state, action) => {
        state.recoveredVehicleLoading = false;
      })
      .addCase(exportRRRRVehicles.pending, (state, action) => {
        state.exportRecoveredVehicleLoading = false;
      })
      .addCase(exportRRRRVehicles.fulfilled, (state, action) => {
        state.exportRecoveredVehicleLoading = false;
        state.exportRecoverData = action.payload;
      })
      .addCase(exportRRRRVehicles.rejected, (state, action) => {
        state.exportRecoveredVehicleLoading = false;
      })
      .addCase(bulkAllocateVehicleAsync.pending, (state, action) => {
        state.bulkAllocateVehicleLoading = true;
      })
      .addCase(bulkAllocateVehicleAsync.fulfilled, (state, action) => {
        state.bulkAllocateVehicleLoading = false;
      })
      .addCase(bulkAllocateVehicleAsync.rejected, (state, action) => {
        state.bulkAllocateVehicleLoading = false;
      });
  },
});

export const {
  canReupload,
  openWarningModal,
  closeFetchData,
  zoopInitiatedToggle,
  zoopFetchingSimulation,
  makeAPayloadForZoop,
  removeError,
  setRRRFilter,
  resetRRRFilter,
  setToggleRRRFilter,
  setRRRFilterType,
  setRecoveryConnection,
  setIotConnectivityFilter
} = deliveryChallanSlice.actions;
export default deliveryChallanSlice.reducer;
