import { createSlice } from "@reduxjs/toolkit";

import {
  CommonStructureListing,
  GetCustomerListing,
  GetExistingModelListing,
} from "../../../types/api.types";
import { getExistingModelThunk } from "./existingModelThunk";

export interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export type InitialState = {
  existingModals: CommonStructureListing & GetExistingModelListing;
};

const initialState: InitialState = {
  existingModals: {
    rowsPerPage: 20,
    totalRows: 0,
    currentPage: 1,
    isLoading: false,
    isError: false,
    message: "",
    data: [],
  },
};

export const existingModelSlice = createSlice({
  name: "existingmodel",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(getExistingModelThunk.pending, (state, action) => {
      state.existingModals = {
        ...state.existingModals,
        isLoading: true,
      };
    });
    builder.addCase(getExistingModelThunk.fulfilled, (state, action) => {
      console.log("state and action received", state, action);

      state.existingModals = {
        ...state.existingModals,
        rowsPerPage: action.payload.rowsPerPage,
        totalRows: action.payload.totalRows,
        currentPage: action.payload.currentPage,
        data: action.payload.data,
        message: action.payload.message,
        isLoading: false,
        isError: false,
      };
    });
    builder.addCase(getExistingModelThunk.rejected, (state, action) => {
      state.existingModals = {
        ...state.existingModals,
        isLoading: false,
        isError: true,
      };
    });
  },
});

let existingModelReducer = existingModelSlice.reducer;

export default existingModelReducer;
