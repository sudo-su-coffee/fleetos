import { combineReducers } from '@reduxjs/toolkit';
import citySlice from './City/cityReducer';
import AddModelReducer from './CreateFleetRequest/AddModal/addModalReducer';
import existingModelReducer from './CreateFleetRequest/ExistingModel/existingModelReducer';
import insuranceClaimsReducer from './InsuranceClaims/insuranceClaimsReducer';
import { aiApi } from './api/aiService';
import { batteryApi } from './api/batteryService';
import { nestApi } from './api/nestService';
import { v2Api } from './api/v2Service';
import common from './common/common';
import CustomerReducer from './customers/customerReducer';
import dashboardSlice from './dashboard/DashboardSlice';
import deliveryChallanReducer from './deliveryChallan/deliveryChallanReducer';
import auditSlice from './slices/audit';
import inspectionSlice from './slices/inspection';
import expenseSlice from './slices/expense';
import fleetGptReducer from './slices/fleetGptSlice';
import serviceSlice from './slices/service';
import sidebarSlice from './slices/sidebar';
import uamReducer from './slices/uam';
import stateReducer from './state/stateReducer';
import summarySlice from './summary/summarySlice';
import vehicle from './vehicle/vehicleSlice';
import scrapSlice from './slices/scrap';
import DeliveryChallanSlice from './slices/DeliveryChallanSlice';
import fleetDashboardSlice from './slices/fleetDashboardSlice'

export const rootReducer = combineReducers({
  [nestApi.reducerPath]: nestApi.reducer,
  [v2Api.reducerPath]: v2Api.reducer,
  [aiApi.reducerPath]: aiApi.reducer,
  [batteryApi.reducerPath]: batteryApi.reducer,
  customerData: CustomerReducer,
  newModelData: AddModelReducer,
  existingModalData: existingModelReducer,
  insuranceClaim: insuranceClaimsReducer,
  deliveryChallan: deliveryChallanReducer,
  cityData: citySlice,
  dashboardData: dashboardSlice,
  stateData: stateReducer,
  audit: auditSlice,
  inspection: inspectionSlice,
  summary: summarySlice,
  common: common,
  expense: expenseSlice,
  vehicle: vehicle,
  uam: uamReducer,
  fleetGpt: fleetGptReducer,
  service: serviceSlice,
  sidebar: sidebarSlice,
  scrap: scrapSlice,
  deliveryChallanSlice: DeliveryChallanSlice,
  fleetDashboardSlice: fleetDashboardSlice

});

export type RootReducer = ReturnType<typeof rootReducer>;
