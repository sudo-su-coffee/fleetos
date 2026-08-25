import { createSlice } from "@reduxjs/toolkit";

import {
  CommonStructureListing,
  GetCustomerListing,
} from "../../types/api.types";
import { getCustomerListingThunk } from "./customerThunks";
export type InitialState = {
  pending: CommonStructureListing & GetCustomerListing;
  approved: CommonStructureListing & GetCustomerListing;
  rejected: CommonStructureListing & GetCustomerListing;
  allCustomers: CommonStructureListing & GetCustomerListing;
};

const initialState: InitialState = {
  allCustomers: {
    rowsPerPage: 10,
    totalRows: 0,
    currentPage: 1,
    isLoading: false,
    isError: false,
    message: "",
    data: [],
  },
  pending: {
    rowsPerPage: 10,
    totalRows: 0,
    currentPage: 1,
    isLoading: false,
    isError: false,
    message: "",
    data: [],
  },
  approved: {
    rowsPerPage: 10,
    totalRows: 0,
    currentPage: 1,
    isLoading: false,
    isError: false,
    message: "",
    data: [],
  },
  rejected: {
    rowsPerPage: 10,
    totalRows: 0,
    currentPage: 1,
    isLoading: false,
    isError: false,
    message: "",
    data: [],
  },
};

export const customerSlice = createSlice({
  name: "customer",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder.addCase(getCustomerListingThunk.pending, (state, action) => {
      if (action.meta.arg.type) {
        state[action.meta.arg.type] = {
          ...state[action.meta.arg.type],
          isLoading: true,
        };
      } else {
        state.allCustomers = {
          ...state.allCustomers,
          isLoading: true,
        };
      }
    });
    builder.addCase(getCustomerListingThunk.fulfilled, (state, action) => {
      console.log("state and action received", state, action);

      if (action.meta.arg.type) {
        state[action.meta.arg.type] = {
          ...state[action.meta.arg.type],
          rowsPerPage: action.payload.rowsPerPage,
          totalRows: action.payload.totalRows,
          currentPage: action.payload.currentPage,
          data: action.payload.data,
          message: action.payload.message,
          isLoading: false,
          isError: false,
        };
      } else {
        state.allCustomers = {
          ...state.allCustomers,
          rowsPerPage: action.payload.rowsPerPage,
          totalRows: action.payload.totalRows,
          currentPage: action.payload.currentPage,
          data: action.payload.data,
          message: action.payload.message,
          isLoading: false,
          isError: false,
        };
      }
    });
    builder.addCase(getCustomerListingThunk.rejected, (state, action) => {
      if (action.meta.arg.type) {
        state[action.meta.arg.type] = {
          ...state[action.meta.arg.type],
          isError: true,
          isLoading: false,
        };
      } else {
        state.allCustomers = {
          ...state.allCustomers,
          isLoading: false,
          isError: true,
        };
      }
    });
  },
});

let CustomerReducer = customerSlice.reducer;

export default CustomerReducer;
