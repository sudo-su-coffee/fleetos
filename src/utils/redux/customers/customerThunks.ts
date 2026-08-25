import { createAsyncThunk } from "@reduxjs/toolkit";
import { get } from "../../api/axios";
import {
  GetCustomerListing,
  getCustomerListingQueryParams,
} from "../../types/api.types";
import { AppActions } from "../actions";
import { AppThunk } from "../store";

export const getCustomerListing =
  (data: getCustomerListingQueryParams = {}): AppThunk =>
  (dispatch, getState) =>
    dispatch(
      getCustomerListingThunk(
        data.type
          ? {
              page: getState().customerData[data.type].currentPage,
              perPageItem: getState().customerData[data.type].rowsPerPage,
              ...data,
            }
          : {
              page: getState().customerData.allCustomers.currentPage,
              perPageItem: getState().customerData.allCustomers.rowsPerPage,
              ...data,
            }
      )
    );

export const getCustomerListingThunk = createAsyncThunk(
  AppActions.GET_CUSTOMERS,
  async (data: getCustomerListingQueryParams, { getState }: any) => {
    let response = await get<GetCustomerListing>(
      "/api/customer/customerListing",
      data.type
        ? {
            page: getState().customerData[data.type].currentPage,
            perPageItem: getState().customerData[data.type].rowsPerPage,
            ...data,
          }
        : {
            page: getState().customerData.allCustomers.currentPage,
            perPageItem: getState().customerData.allCustomers.rowsPerPage,
            ...data,
          }
    );
    console.log("getCustomerListingThunk response", response);
    return response;
  }
  // {
  //   condition: (data, { getState, extra }) => {
  //
  //     const { users } = getState();
  //     const fetchStatus = users.requests[userId];
  //     if (fetchStatus === "fulfilled" || fetchStatus === "loading") {
  //       // Already fetched or in progress, don't need to re-fetch
  //       return false;
  //     }
  //   },
  // }
);
