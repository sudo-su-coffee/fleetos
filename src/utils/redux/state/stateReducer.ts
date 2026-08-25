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
  stateData: string[];
  loading: boolean;
  error: string | null; // Added for error tracking
}

const initialState: InitialState = {
  stateData: [],
  loading: false,
  error: null,
};

export const getState = createAsyncThunk("state/stateAsync", async () => {
  const response = await axiosService.get("states");
  return response.data;
});

const stateSlice = createSlice({
  name: "state",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getState.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        getState.fulfilled,
        (state, action: PayloadAction<string[]>) => {
          state.stateData = [...action.payload];
          state.loading = false;
        }
      )
      .addCase(getState.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Something went wrong";
      });
  },
})

export default stateSlice.reducer
