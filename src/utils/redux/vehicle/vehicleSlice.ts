import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { axiosService, nestService } from '../../api/axios';

// Types
interface VehicleDetails {
  id: string;
  [key: string]: any; // Allow any additional properties from API response
}
interface InformationScoreParam {
  key: string;
  value: string | null;
  label: string;
}
interface InformationScoreResponse {
  information_score: {
    information_score: number;
    information_score_params: InformationScoreParam[];
  };
}
interface MobilizationStatus {
  mobilizationStatus: number | null;
  immobilizedBy: string;
}
interface ImmobilizationRequestTypeResponse {
  message: string;
  data: {
    vehicleId: string;
    requestTypeAvailable: boolean;
    requestTypes: string[];
  };
}
interface ImmobilizationHistoryItem {
  timestamp: string;
  status: 'mobilize' | 'immobilize';
  component: string | null;
  phoneNo: string;
  reason: string | null;
  description: string | null;
}
interface ImmobilizationHistoryResponse {
  success: boolean;
  data: ImmobilizationHistoryItem[];
}
interface ImmobilizationHistoryParams {
  start_date?: string;
  end_date?: string;
  request_status?: string;
  immobilized_by?: string;
}

interface Fault {
  code: string;
  status: boolean;
  description: string;
  isCalculated: boolean;
}

export interface CategoryFault {
  category: string;
  faults: Fault[];
}

interface FaultsResponse {
  statusCode: number;
  status: string;
  message: string;
  data: CategoryFault[];
}

interface VehicleState {
  vehicleDetails: {
    data: VehicleDetails | null;
    isLoading: boolean;
    error: string | null;
  };
  informationScore: {
    score: number;
    params: InformationScoreParam[];
    isLoading: boolean;
    error: string | null;
  };
  mobilization: {
    immobilizeStatus: number | null;
    immobilizedBy: string;
    isLoading: boolean;
    error: string | null;
  };
  immobilizationRequestType: {
    data: {
      vehicleId: string;
      requestTypeAvailable: boolean;
      requestTypes: Array<'safe' | 'immediate' | ''>;
    } | null;
    isLoading: boolean;
    error: string | null;
  };
  immobilizationHistory: {
    data: ImmobilizationHistoryItem[];
    isLoading: boolean;
    error: string | null;
  };
  faults: {
    data: CategoryFault[] | null;
    isLoading: boolean;
    error: string | null;
  };
}

const initialState: VehicleState = {
  vehicleDetails: {
    data: null,
    isLoading: false,
    error: null,
  },
  informationScore: {
    score: 0,
    params: [],
    isLoading: false,
    error: null,
  },
  mobilization: {
    immobilizeStatus: null,
    immobilizedBy: '',
    isLoading: false,
    error: null,
  },
  immobilizationRequestType: {
    data: null,
    isLoading: false,
    error: null,
  },
  immobilizationHistory: {
    data: [],
    isLoading: false,
    error: null,
  },
  faults: {
    data: null,
    isLoading: false,
    error: null,
  },
};

// Async thunk for fetching vehicle details
export const fetchVehicleDetails = createAsyncThunk(
  'vehicle/fetchDetails',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await nestService.get(`vehicle/vehicles/get-details/?id=${id}`);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vehicle details');
    }
  },
);

// Async thunk for fetching information score
export const fetchInformationScore = createAsyncThunk(
  'vehicle/fetchInformationScore',
  async (vId: string | undefined, { rejectWithValue }) => {
    try {
      const { data } = await axiosService.get(`/vehicle/information-score/${vId}`);
      return data as InformationScoreResponse;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch information score');
    }
  },
);

// Async thunk for fetching mobilization status
export const fetchMobilizationStatus = createAsyncThunk(
  'vehicle/fetchMobilizationStatus',
  async (vId: string | undefined, { rejectWithValue }) => {
    try {
      const response = await axiosService.get(`/vehicle-immobilization-status/get/${vId}`);
      return response.data.data as MobilizationStatus;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch mobilization status');
    }
  },
);

export const fetchImmobilizationRequestType = createAsyncThunk(
  'vehicle/fetchImmobilizationRequestType',
  async (vehicleId: string, { rejectWithValue }) => {
    try {
      const response = await axiosService.get(`vehicle-immobilization-status/request-type/${vehicleId}`, {
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          local_environment_access_token:
            import.meta.env.VITE_ENVIRONMENT === 'local'
              ? import.meta.env.VITE_LOCAL_AUTH_TOKEN
              : undefined,
        },
      });
      return response.data as ImmobilizationRequestTypeResponse;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch immobilization request type');
    }
  },
);

//
export const fetchImmobilizationHistory = createAsyncThunk(
  'vehicle/fetchImmobilizationHistory',
  async (
    { vehicleId, params }: { vehicleId: string; params: ImmobilizationHistoryParams },
    { rejectWithValue },
  ) => {
    try {
      // Filter out empty parameters
      const filteredParams = Object.entries(params).reduce((acc, [key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          acc[key as keyof ImmobilizationHistoryParams] = value;
        }
        return acc;
      }, {} as ImmobilizationHistoryParams);

      const response = await axiosService.get<ImmobilizationHistoryResponse>(
        `/vehicle-immobilization-status/immobilization-history/${vehicleId}`,
        { params: filteredParams },
      );

      if (response.data.success) {
        return response.data;
      } else {
        return rejectWithValue('Failed to fetch data');
      }
    } catch (error: any) {
      return rejectWithValue('An error occurred while fetching data');
    }
  },
);

export const fetchVehicleFaults = createAsyncThunk(
  'vehicle/fetchFaults',
  async (vehicleId: string, { rejectWithValue }) => {
    try {
      const response = await nestService.get(`/vehicle/faults?vehicleId=${vehicleId}`);
      return response.data as FaultsResponse;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch vehicle faults');
    }
  },
);

// Slice
const vehicleSlice = createSlice({
  name: 'vehicle',
  initialState,
  reducers: {
    clearVehicleDetails: (state) => {
      state.vehicleDetails = initialState.vehicleDetails;
    },
    clearInformationScore: (state) => {
      state.informationScore = initialState.informationScore;
    },
    clearMobilizationStatus: (state) => {
      state.mobilization = initialState.mobilization;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchVehicleDetails.pending, (state) => {
        state.vehicleDetails.isLoading = true;
        state.vehicleDetails.error = null;
      })
      .addCase(fetchVehicleDetails.fulfilled, (state, action: PayloadAction<VehicleDetails>) => {
        state.vehicleDetails.isLoading = false;
        state.vehicleDetails.data = action.payload;
        state.vehicleDetails.error = null;
      })
      .addCase(fetchVehicleDetails.rejected, (state, action) => {
        state.vehicleDetails.isLoading = false;
        state.vehicleDetails.error = action.payload as string;
      })
      .addCase(fetchInformationScore.pending, (state) => {
        state.informationScore.isLoading = true;
        state.informationScore.error = null;
      })
      .addCase(fetchInformationScore.fulfilled, (state, action: PayloadAction<InformationScoreResponse>) => {
        state.informationScore.isLoading = false;
        state.informationScore.score = action.payload.information_score.information_score;
        state.informationScore.params = action.payload.information_score.information_score_params;
        state.informationScore.error = null;
      })
      .addCase(fetchInformationScore.rejected, (state, action) => {
        state.informationScore.isLoading = false;
        state.informationScore.error = action.payload as string;
        state.informationScore.score = 0;
        state.informationScore.params = [];
      })
      .addCase(fetchMobilizationStatus.pending, (state) => {
        state.mobilization.isLoading = true;
        state.mobilization.error = null;
      })
      .addCase(fetchMobilizationStatus.fulfilled, (state, action: PayloadAction<MobilizationStatus>) => {
        state.mobilization.isLoading = false;
        state.mobilization.immobilizeStatus = action.payload.mobilizationStatus;
        state.mobilization.immobilizedBy = action.payload.immobilizedBy;
        state.mobilization.error = null;
      })
      .addCase(fetchMobilizationStatus.rejected, (state, action) => {
        state.mobilization.isLoading = false;
        state.mobilization.error = action.payload as string;
        state.mobilization.immobilizeStatus = null;
        state.mobilization.immobilizedBy = '';
      })
      .addCase(fetchImmobilizationRequestType.pending, (state) => {
        state.immobilizationRequestType.isLoading = true;
        state.immobilizationRequestType.error = null;
      })
      .addCase(
        fetchImmobilizationRequestType.fulfilled,
        (state, action: PayloadAction<ImmobilizationRequestTypeResponse>) => {
          state.immobilizationRequestType.isLoading = false;
          state.immobilizationRequestType.data = {
            vehicleId: action.payload.data.vehicleId,
            requestTypeAvailable: action.payload.data.requestTypeAvailable,
            requestTypes: action.payload.data.requestTypes as ('' | 'safe' | 'immediate')[],
          };
          state.immobilizationRequestType.error = null;
        },
      )
      .addCase(fetchImmobilizationRequestType.rejected, (state, action) => {
        state.immobilizationRequestType.isLoading = false;
        state.immobilizationRequestType.error = action.payload as string;
        state.immobilizationRequestType.data = null;
      })
      .addCase(fetchImmobilizationHistory.pending, (state) => {
        state.immobilizationHistory.isLoading = true;
        state.immobilizationHistory.error = null;
      })
      .addCase(
        fetchImmobilizationHistory.fulfilled,
        (state, action: PayloadAction<ImmobilizationHistoryResponse>) => {
          state.immobilizationHistory.isLoading = false;
          state.immobilizationHistory.data = action.payload.data;
          state.immobilizationHistory.error = null;
        },
      )
      .addCase(fetchImmobilizationHistory.rejected, (state, action) => {
        state.immobilizationHistory.isLoading = false;
        state.immobilizationHistory.error = action.payload as string;
        state.immobilizationHistory.data = [];
      })
      .addCase(fetchVehicleFaults.pending, (state) => {
        state.faults.isLoading = true;
        state.faults.error = null;
      })
      .addCase(fetchVehicleFaults.fulfilled, (state, action: PayloadAction<FaultsResponse>) => {
        state.faults.isLoading = false;
        state.faults.data = action.payload.data;
        state.faults.error = null;
      })
      .addCase(fetchVehicleFaults.rejected, (state, action) => {
        state.faults.isLoading = false;
        state.faults.error = action.payload as string;
        state.faults.data = null;
      });
  },
});

export const { clearVehicleDetails, clearInformationScore, clearMobilizationStatus } = vehicleSlice.actions;
export default vehicleSlice.reducer;
