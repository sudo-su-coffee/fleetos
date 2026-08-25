import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { axiosService } from "../../api/axios";
type Option = {
  value: string;
  label: string;
};
// Define types
interface dataType {
    city: Option[];
}

interface InitialState {
  cityData: string[];
  loading: boolean;
  stateData: string[];
  error: string | null; // Added for error tracking
  cityDataByState: string[];
}

const initialState: InitialState = {
  cityData: [],
  loading: false,
  stateData: [],
  error: null,
  cityDataByState: [],
};

export const getCity = createAsyncThunk("city/cityAsync", async () => {
  const response = await axiosService.get("cities?state");
  return response.data;
});
export const getState = createAsyncThunk("state/stateAsync", async () => {
  const response = await axiosService.get("states");

  return response.data.data;
});

export const getCityByState = createAsyncThunk("city/cityByStateAsync", async (state: string) => {
  const response = await axiosService.get(`cities?state=${state}`);
  return response.data;
});

const citySlice = createSlice({
  name: "city",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCity.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        getCity.fulfilled,
        (state, action: PayloadAction<string[]>) => {
          state.cityData = [...action.payload];
          state.loading = false;
        }
      )
      .addCase(getCity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      })
      .addCase(getState.pending, (state) => {
        state.loading = true;
      })
      .addCase(getState.fulfilled, (state, action: PayloadAction<string[]>) => {
        state.stateData = [...action.payload];
        state.loading = false;
      })
      .addCase(getState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      })
      .addCase(getCityByState.pending, (state) => {
        state.loading = true;
      })
      .addCase(getCityByState.fulfilled, (state, action: PayloadAction<string[]>) => {
        state.cityDataByState = [...action.payload];
        state.loading = false;
      })
      .addCase(getCityByState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
})

export default citySlice.reducer
