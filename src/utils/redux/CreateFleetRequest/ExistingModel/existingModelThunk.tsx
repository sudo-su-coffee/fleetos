import { createAsyncThunk } from "@reduxjs/toolkit";
import { get } from "../../../api/axios";
import {
  GetCustomerListing,
  getCustomerListingQueryParams,
  GetExistingModelListing,
  getExistingModelListingParams,
} from "../../../types/api.types";
import { AppActions } from "../../actions";
import { AppThunk } from "../../store";

export const getExistingModel =
  (data: getExistingModelListingParams): AppThunk =>
  (dispatch, getState) => {
    let state = getState().existingModalData.existingModals;
    console.log("state view");
    return dispatch(
      getExistingModelThunk({
        page: state.currentPage,
        perPageItem: state.rowsPerPage,
        ...data,
      })
    );
  };

export const getExistingModelThunk = createAsyncThunk(
  AppActions.GET_EXISTINGMODEL,
  async (data: getExistingModelListingParams) => {
    return get<GetExistingModelListing>("/api/vehicle/vehicleModels", data);
  }
);
