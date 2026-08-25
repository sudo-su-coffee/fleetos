import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { axiosService } from '../../api/axios';
import { SummaryPayload, SummaryResponse } from './summary.types';

interface SummaryState {
  data: {
    [key: string]: SummaryResponse;
  };
  loading: {
    [key: string]: boolean;
  };
  error: {
    [key: string]: string | null;
  };
}

const initialState: SummaryState = {
  data: {},
  loading: {},
  error: {},
};

export const fetchSummaryData = createAsyncThunk(
  'summary/fetchData',
  async (payload: SummaryPayload, { rejectWithValue }) => {
    try {
      const { data } = await axiosService.post('delivery-challan/connection-details', payload);
      return {
        page: payload.page,
        data: data?.data || {},
      };
    } catch (error: any) {
      return rejectWithValue({
        page: payload.page,
        error: error.response?.data?.message || 'Failed to fetch summary data',
      });
    }
  },
);

const summarySlice = createSlice({
  name: 'summary',
  initialState,
  reducers: {
    clearSummaryData: (state, action) => {
      const page = action.payload;
      if (page) {
        delete state.data[page];
        delete state.loading[page];
        delete state.error[page];
      } else {
        state.data = {};
        state.loading = {};
        state.error = {};
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSummaryData.pending, (state, action) => {
        const page = action.meta.arg.page;
        state.loading[page] = true;
        state.error[page] = null;
      })
      .addCase(fetchSummaryData.fulfilled, (state, action) => {
        const { page, data } = action.payload;
        state.data[page] = data;
        state.loading[page] = false;
        state.error[page] = null;
      })
      .addCase(fetchSummaryData.rejected, (state, action) => {
        const { page, error } = action.payload as { page: string; error: string };
        state.loading[page] = false;
        state.error[page] = error;
      });
  },
});

export const { clearSummaryData } = summarySlice.actions;
export default summarySlice.reducer;
