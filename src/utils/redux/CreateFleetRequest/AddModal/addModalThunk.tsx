import { createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { get, post, postForm } from "../../../api/axios";
import {
  GetCustomerListing,
  getCustomerListingQueryParams,
  SendIdentificationDataType,
  SendIdentificationDataResp,
  SendDetailsDataType,
  SendDetailsDataResp,
  SendBatteryPackDataType,
  SendBatteryPackDataResp,
  ServiceAlertPayloadType,
  SendServiceAlertDataResp,
} from "../../../types/api.types";
import { AppActions } from "../../actions";
import { AppThunk } from "../../store";

export const SendIdentificationData =
  (data: SendIdentificationDataType): AppThunk =>
  (dispatch, getState) => {
    return dispatch(IdentificationThunk(data));
  };

export const IdentificationThunk = createAsyncThunk(
  AppActions.POST_IDENTIFICATION,
  async (data: SendIdentificationDataType) => {
    let formData = new FormData();

    Object.keys(data.vehicle_images).map((eachImage) =>
      formData.append(
        `vehicle_images_${eachImage}`,
        // @ts-ignore
        data.vehicle_images[eachImage]
      )
    );
    Object.keys(data).map((eachKey) => {
      //@ts-ignore
      eachKey !== "vehicle_images" && formData.append(eachKey, data[eachKey]);
    });
    let response = await postForm<SendIdentificationDataResp>(
      "/api/vehicle/addModel",
      formData
    );
    console.log("addModel response", response);
    return response;
  }
);

export const SendDetailsData =
  (data: SendDetailsDataType): AppThunk =>
  (dispatch, getState) => {
    return dispatch(DetailsThunk(data));
  };

export const DetailsThunk = createAsyncThunk(
  AppActions.POST_DETAILS,
  async (data: SendDetailsDataType, { rejectWithValue }) => {
    let formData = new FormData();
    Object.keys(data).map((eachKey) => {
      //@ts-ignore
      formData.append(eachKey, data[eachKey]);
    });

    return postForm("/api/vehicle/addModel", formData)
      .then((response: any) => response.data as SendDetailsDataResp)
      .catch((error: any) => rejectWithValue(error?.response?.data || error));
  }
);
export const SendBatteryPackData =
  (data: SendBatteryPackDataType): AppThunk =>
  (dispatch, getState) => {
    return dispatch(SendBatteryPackThunk(data));
  };
export const SendBatteryPackThunk = createAsyncThunk(
  AppActions.POST_BATTERYPACK,
  async (data: SendBatteryPackDataType, { rejectWithValue }) => {
    let formData = new FormData();
    Object.keys(data).map((eachKey) => {
      //@ts-ignore
      eachKey !== "vehicle_images" && formData.append(eachKey, data[eachKey]);
    });
    return postForm("/api/vehicle/addModel", formData)
      .then((response: any) => response.data as SendBatteryPackDataResp)
      .catch((error: any) => rejectWithValue(error?.response?.data || error));
  }
);
export const SendServiceAlertData =
  (data: ServiceAlertPayloadType): AppThunk =>
  (dispatch, getState) => {
    return dispatch(SendServiceAlertThunk(data));
  };
export const SendServiceAlertThunk = createAsyncThunk(
  AppActions.POST_SERVICEALERT,
  async (data: ServiceAlertPayloadType, { rejectWithValue }) => {
    let formData = new FormData();
    Object.keys(data).map((eachKey) => {
      //@ts-ignore
      formData.append(eachKey, data[eachKey]);
    });
    return postForm<SendServiceAlertDataResp>("/api/vehicle/addModel", formData)
      .then((response: any) => response.data as SendServiceAlertDataResp)
      .catch((error: any) => rejectWithValue(error?.response?.data || error));
  }
);
