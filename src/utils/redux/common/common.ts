import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { nestService } from '../../api/axios';
import { Option } from '../slices/audit';

enum ROUTES {
  FETCH_MANUFACTURERS = '/vehicle/asset-models/manufacturer/options',
  ADD_MANUFACTURER = '/vehicle/asset-models/manufacturer',
}
// Types
interface Approver {
  id: string;
  name: string;
}

interface ApproverState {
  data: Approver[];
  loadingApproval: boolean;
  error: string | null;
}

interface manufacturerState {
  data: Option[];
  loadingManufacturer: boolean;
  error: string | null;
  addManufacturerStatus: {
    loading: boolean;
    error: string | null;
    success: boolean;
  };
}
interface AddManufacturerPayload {
  manufacturer_name: string;
}

interface CommonState {
  approvers: ApproverState;
  manufacturer: manufacturerState;
}

const initialState: CommonState = {
  approvers: {
    data: [],
    loadingApproval: false,
    error: null,
  },
  manufacturer: {
    data: [],
    loadingManufacturer: false,
    error: null,
    addManufacturerStatus: {
      loading: false,
      error: null,
      success: false,
    },
  },
};

// Async Thunk
export const fetchApprovers = createAsyncThunk(
  'common/fetchApprovers',
  async (endpoint: string = 'repossession/approvers', { rejectWithValue }) => {
    try {
      const response = await nestService.get('vehicle/' + endpoint);
      return response.data?.data ?? [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message ?? 'Please try again');
    }
  },
);
// Async Thunk
export const fetchManufacturers = createAsyncThunk(
  'common/fetchManufacturers',
  async (_, { rejectWithValue }) => {
    try {
      const response = await nestService.get(ROUTES.FETCH_MANUFACTURERS);
      return response.data?.data ?? [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message ?? 'Please try again');
    }
  },
);
// Add Manufacturer Thunk
export const addManufacturer = createAsyncThunk(
  'common/addManufacturer',
  async (payload: AddManufacturerPayload, { rejectWithValue }) => {
    try {
      const response = await nestService.put(ROUTES.ADD_MANUFACTURER, payload);
      return response.data?.data ?? [];
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message ?? 'Please try again');
    }
  },
);

const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchApprovers.pending, (state) => {
        state.approvers.loadingApproval = true;
        state.approvers.error = null;
      })
      .addCase(fetchApprovers.fulfilled, (state, action: PayloadAction<Approver[]>) => {
        state.approvers.loadingApproval = false;
        state.approvers.data = action.payload;
        state.approvers.error = null;
      })
      .addCase(fetchApprovers.rejected, (state, action) => {
        state.approvers.loadingApproval = false;
        state.approvers.error = action.payload as string;
        state.approvers.data = [];
      })
      .addCase(fetchManufacturers.pending, (state) => {
        state.manufacturer.loadingManufacturer = true;
        state.manufacturer.error = null;
      })
      .addCase(fetchManufacturers.fulfilled, (state, action: PayloadAction<Option[]>) => {
        state.manufacturer.loadingManufacturer = false;
        state.manufacturer.data = action.payload;
        state.manufacturer.error = null;
      })
      .addCase(fetchManufacturers.rejected, (state, action) => {
        state.manufacturer.loadingManufacturer = false;
        state.manufacturer.error = action.payload as string;
        state.manufacturer.data = [];
      })
      .addCase(addManufacturer.pending, (state) => {
        state.manufacturer.addManufacturerStatus.loading = true;
        state.manufacturer.error = null;
      })
      .addCase(addManufacturer.fulfilled, (state, action: PayloadAction<Option[]>) => {
        state.manufacturer.addManufacturerStatus.loading = false;
        state.manufacturer.error = null;
      })
      .addCase(addManufacturer.rejected, (state, action) => {
        state.manufacturer.addManufacturerStatus.loading = false;
        state.manufacturer.error = action.payload as string;
      });
  },
});

export default commonSlice.reducer;
