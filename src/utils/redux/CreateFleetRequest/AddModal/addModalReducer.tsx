import { createSlice } from "@reduxjs/toolkit";

import {
  BatteryPackRespDataTypes,
  IdentificationDataType,
  SendDetailsDataTypes,
  SendServiceAlertDataTypes,
} from "../../../types/api.types";
import {
  DetailsThunk,
  IdentificationThunk,
  SendBatteryPackThunk,
  SendServiceAlertThunk,
} from "./addModalThunk";

export interface Identification {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export type InitialState = {
  newModel: {
    isLoading: boolean;
    isError: boolean;
    message: string;
    identificationdata: Partial<IdentificationDataType>;
    batterypackdata: Partial<BatteryPackRespDataTypes>;
    detailsdata: Partial<SendDetailsDataTypes>;
    servicealertdata: Partial<SendServiceAlertDataTypes>;
    leasePlans: Partial<SendServiceAlertDataTypes>;
  };
};

const initialState: InitialState = {
  newModel: {
    isLoading: false,
    isError: false,
    message: "",
    identificationdata: {},
    detailsdata: {},
    batterypackdata: {},
    servicealertdata: {},
    leasePlans: {},
  },
};

export const AddModel = createSlice({
  name: "addModel",
  initialState,
  reducers: {
    loadData: (state, action) => {
      console.log("data load", action);
      state.newModel = {
        isLoading: false,
        isError: false,
        message: "",
        identificationdata: action.payload.identification,
        detailsdata: action.payload.details,
        batterypackdata: action.payload.batteryDetails,
        servicealertdata: action.payload.service,
        leasePlans: action.payload.service,
      };
    },
  },
  extraReducers(builder) {
    builder.addCase(IdentificationThunk.pending, (state, action) => {
      state.newModel = {
        ...state.newModel,
        isLoading: true,
      };
    });
    builder.addCase(IdentificationThunk.fulfilled, (state, action) => {
      console.log("state and action received", state, action);

      state.newModel = {
        ...state.newModel,
        identificationdata: {
          ...state.newModel.identificationdata,
          ...action.payload.data,
        },
        isLoading: false,
        isError: false,
      };
    });
    builder.addCase(IdentificationThunk.rejected, (state, action) => {
      state.newModel = {
        ...state.newModel,
        isLoading: false,
        isError: true,
      };
    });
    builder.addCase(DetailsThunk.pending, (state, action) => {
      state.newModel = {
        ...state.newModel,
        isLoading: true,
      };
    });
    builder.addCase(DetailsThunk.fulfilled, (state, action) => {
      console.log("state and action Details", state, action);

      state.newModel = {
        ...state.newModel,
        detailsdata: {
          ...state.newModel.detailsdata,
          ...(action.payload?.data || {}),
        },
        isLoading: false,
        isError: false,
      };
    });
    builder.addCase(DetailsThunk.rejected, (state, action) => {
      state.newModel = {
        ...state.newModel,
        isLoading: false,
        isError: true,
      };
    });
    builder.addCase(SendBatteryPackThunk.pending, (state, action) => {
      state.newModel = {
        ...state.newModel,
        isLoading: true,
      };
    });
    builder.addCase(SendBatteryPackThunk.fulfilled, (state, action) => {
      console.log("state and action batterypackdata", state, action);

      state.newModel = {
        ...state.newModel,
        batterypackdata: {
          ...state.newModel.batterypackdata,
          ...action.payload.data,
        },
        isLoading: false,
        isError: false,
      };
    });
    builder.addCase(SendBatteryPackThunk.rejected, (state, action) => {
      state.newModel = {
        ...state.newModel,
        isLoading: false,
        isError: true,
      };
    });
    builder.addCase(SendServiceAlertThunk.pending, (state, action) => {
      state.newModel = {
        ...state.newModel,
        isLoading: true,
      };
    });
    builder.addCase(SendServiceAlertThunk.fulfilled, (state, action) => {
      console.log("state and action batterypackdata", state, action);

      state.newModel = {
        ...state.newModel,
        servicealertdata: {},
        identificationdata: {},
        detailsdata: {},
        batterypackdata: {},
        isLoading: false,
        isError: false,
      };
    });
    builder.addCase(SendServiceAlertThunk.rejected, (state, action) => {
      state.newModel = {
        ...state.newModel,
        isLoading: false,
        isError: true,
      };
    });
  },
});

export const { loadData } = AddModel.actions;

let AddModelReducer = AddModel.reducer;

export default AddModelReducer;
