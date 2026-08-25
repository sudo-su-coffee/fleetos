import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createApiThunk } from "../createApiThunk";


// Generalized Data State interface
interface DataState<T = any> {
  data: T;
  isLoading: boolean;
  error: string | null;
}


// Generalized Initial State
interface InitialState {
  fleetSizeData: DataState;
  aumData: DataState;
  totalDistanceData: DataState;
  carbonOffsetData: DataState;
  serviceDueCount:DataState
  insuranceRenewalCount:DataState
  serviceOverdueCount    :DataState
  lowUtilizationCount:DataState
  deepDischargeCount:DataState

  fleetSizePieData: DataState;
  offRoadVehiclesData: DataState;
  aumPieData: DataState;
  vehicleAnalyticsData: DataState;
  totalDistanceRunGraph: DataState;
  getTopFiveCustomersTableData: DataState;
  getTopFiveCitiesTableData: DataState;
  getTopFiveOEMTableData: DataState;
  fleetGrowthData: DataState;
  getTopFiveDriverTableData: DataState;
  fleetSizeOemData: DataState;

  filters: DataState;
}

const initialState: InitialState = {
  fleetSizeData: { data: {}, isLoading: false, error: null },
  aumData: { data: [], isLoading: false, error: null },
  totalDistanceData: { data: [], isLoading: false, error: null },
  carbonOffsetData: { data: [], isLoading: false, error: null },
  serviceDueCount:{ data: [], isLoading: false, error: null },
  insuranceRenewalCount:{ data: [], isLoading: false, error: null },
  serviceOverdueCount:{ data: [], isLoading: false, error: null },
  lowUtilizationCount:{ data: [], isLoading: false, error: null },
  deepDischargeCount:{ data: [], isLoading: false, error: null },

  fleetSizePieData: { data: [], isLoading: false, error: null },
  offRoadVehiclesData: { data: [], isLoading: false, error: null },
  aumPieData: { data: [], isLoading: false, error: null },
  vehicleAnalyticsData: { data: [], isLoading: false, error: null },
  totalDistanceRunGraph: { data: [], isLoading: false, error: null },
  getTopFiveCustomersTableData: { data: [], isLoading: false, error: null },
  getTopFiveCitiesTableData: { data: [], isLoading: false, error: null },
  getTopFiveOEMTableData: { data: [], isLoading: false, error: null },
  fleetGrowthData: { data: [], isLoading: false, error: null },
  getTopFiveDriverTableData: { data: [], isLoading: false, error: null },
  fleetSizeOemData: { data: [], isLoading: false, error: null },

  filters: { data: [], isLoading: false, error: null },
};

const ALERT_ASSET_URL = "alerts/asset-analytics";
const VEHICLE_ASSET_URL = "vehicle/asset-analytics";

// Utility function to create async thunks with dynamic method and request body

  
  
 // createApiThunk('name',method, url)
export const fetchFleetSize = createApiThunk("dashboardData/fleetSize", 'POST', `${VEHICLE_ASSET_URL}/getFleetSize`);
export const fetchAumData = createApiThunk("dashboardData/aumData", 'POST', `${VEHICLE_ASSET_URL}/getAUM`);
export const fetchTotalDistanceRun = createApiThunk("dashboardData/totalDistance", 'POST', `${VEHICLE_ASSET_URL}/getTotalDistanceRun`);
export const fetchCarbonOffset = createApiThunk("dashboardData/carbonOffset", 'POST', `${VEHICLE_ASSET_URL}/getCarbonOffset`);

export const fetchServiceDueCount = createApiThunk("dashboardData/getServiceDueCount", 'POST', `${ALERT_ASSET_URL}/getServiceDueCount`);

export const fetchServiceOverdue = createApiThunk("dashboardData/getServiceOverdueCount", 'POST', `${ALERT_ASSET_URL}/getServiceOverdueCount`);

export const fetchDeepDischargeCount = createApiThunk("dashboardData/getDeepDischargeCount", 'POST', `${ALERT_ASSET_URL}/getDeepDischargeCount`);

export const fetchInsuranceRenewalCount = createApiThunk("dashboardData/getInsuranceRenewalCount", 'POST', `${ALERT_ASSET_URL}/getInsuranceRenewalCount`);

export const fetchLowUtilizationCount = createApiThunk("dashboardData/getLowUtilizationCount", 'POST', `${ALERT_ASSET_URL}/getLowUtilizationCount`);

export const fetchFleetSizePieData = createApiThunk("dashboardData/fleetSizePieData", 'POST', `${VEHICLE_ASSET_URL}/getFleetSizePieChart`); 

export const fetchOffRoadVehiclesData = createApiThunk("dashboardData/offRoadVehiclesData", 'POST', `${VEHICLE_ASSET_URL}/getOffRoadBucket`);

export const fetchAumPieData = createApiThunk("dashboardData/aumPieData", 'POST', `${VEHICLE_ASSET_URL}/getAUMByVehicleCategory`);

export const fetchVehicleAnalyticsData = createApiThunk("dashboardData/getVehicleAnalytics", 'POST', `${VEHICLE_ASSET_URL}/getVehicleAnalytics`);

export const fetchTotalDistanceRunGraph = createApiThunk("dashboardData/totalDistanceRunGraph", 'POST', `${VEHICLE_ASSET_URL}/getTotalDistanceRunGraph`);

export const fetchTopFiveCustomers = createApiThunk("dashboardData/getTopFiveCustomers", 'POST', `${VEHICLE_ASSET_URL}/getTopFiveCustomers`);

export const fetchTopFiveCities = createApiThunk("dashboardData/getTopFiveCities", 'POST', `${VEHICLE_ASSET_URL}/getTopFiveCities`);

// Handle Get request
export const fetchFilters = createApiThunk("dashboardData/filters", 'GET', `${VEHICLE_ASSET_URL}/getFilterDropDown`);

export const fetchTopFiveOEM = createApiThunk("dashboardData/getTopFiveOEM", 'POST', `${VEHICLE_ASSET_URL}/getTopFiveOEMs`);

export const fetchFleetGrowthData = createApiThunk("dashboardData/fleetGrowthData", 'POST', `${VEHICLE_ASSET_URL}/getFleetGrowth`);

export const fetchTopFiveDriver = createApiThunk("dashboardData/getTopFiveDriver", 'POST', `${VEHICLE_ASSET_URL}/topDrivers`);

export const fetchFleetSizeOEMData = createApiThunk("dashboardData/fleetSizeOEMData", 'POST', `${VEHICLE_ASSET_URL}/getFleetSizeList`);

// Slice
const dashboardSlice = createSlice({
    name: "dashboardData",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      const handlePending = (state: DataState<any[]>) => {
        state.isLoading = true;
        state.error = null;
      };
  
      const handleFulfilled = (state: DataState<any[]>, action: PayloadAction<any[]>) => {
        state.isLoading = false;
        state.data = action.payload;
        state.error = null;
      };
  
      const handleRejected = (state: DataState<any[]>, action: PayloadAction<string | undefined>) => {
        state.isLoading = false;
        state.error = action.payload || "Unknown error";
      };
  
      builder
        // Fleet Size
        .addCase(fetchFleetSize.pending, (state) => handlePending(state.fleetSizeData))
        .addCase(fetchFleetSize.fulfilled, (state, action) => handleFulfilled(state.fleetSizeData, action))
        .addCase(fetchFleetSize.rejected, (state, action) => handleRejected(state.fleetSizeData, action))
  
        // AUM Data
        .addCase(fetchAumData.pending, (state) => handlePending(state.aumData))
        .addCase(fetchAumData.fulfilled, (state, action) => handleFulfilled(state.aumData, action))
        .addCase(fetchAumData.rejected, (state, action) => handleRejected(state.aumData, action))
  
        // Total Distance Run
        .addCase(fetchTotalDistanceRun.pending, (state) => handlePending(state.totalDistanceData))
        .addCase(fetchTotalDistanceRun.fulfilled, (state, action) => handleFulfilled(state.totalDistanceData, action))
        .addCase(fetchTotalDistanceRun.rejected, (state, action) => handleRejected(state.totalDistanceData, action))
  
        // Carbon Offset
        .addCase(fetchCarbonOffset.pending, (state) => handlePending(state.carbonOffsetData))
        .addCase(fetchCarbonOffset.fulfilled, (state, action) => handleFulfilled(state.carbonOffsetData, action))
        .addCase(fetchCarbonOffset.rejected, (state, action) => handleRejected(state.carbonOffsetData, action))

        // Service due Count
        .addCase(fetchServiceDueCount.pending, (state) => handlePending(state.serviceDueCount))
        .addCase(fetchServiceDueCount.fulfilled, (state, action) => handleFulfilled(state.serviceDueCount, action))
        .addCase(fetchServiceDueCount.rejected, (state, action) => handleRejected(state.serviceDueCount, action))

        // Service overdue
        .addCase(fetchServiceOverdue.pending, (state) => handlePending(state.serviceOverdueCount))
        .addCase(fetchServiceOverdue.fulfilled, (state, action) => handleFulfilled(state.serviceOverdueCount, action))
        .addCase(fetchServiceOverdue.rejected, (state, action) => handleRejected(state.serviceOverdueCount, action))

        //deepDischargeCount
        .addCase(fetchDeepDischargeCount.pending, (state) => handlePending(state.deepDischargeCount))
        .addCase(fetchDeepDischargeCount.fulfilled, (state, action) => handleFulfilled(state.deepDischargeCount, action))
        .addCase(fetchDeepDischargeCount.rejected, (state, action) => handleRejected(state.deepDischargeCount, action))

        // insuranceRenewalCount
        .addCase(fetchInsuranceRenewalCount.pending, (state) => handlePending(state.insuranceRenewalCount))
        .addCase(fetchInsuranceRenewalCount.fulfilled, (state, action) => handleFulfilled(state.insuranceRenewalCount, action))
        .addCase(fetchInsuranceRenewalCount.rejected, (state, action) => handleRejected(state.insuranceRenewalCount, action))

        //lowUtilizationCount
        .addCase(fetchLowUtilizationCount.pending, (state) => handlePending(state.lowUtilizationCount))
        .addCase(fetchLowUtilizationCount.fulfilled, (state, action) => handleFulfilled(state.lowUtilizationCount, action))
        .addCase(fetchLowUtilizationCount.rejected, (state, action) => handleRejected(state.lowUtilizationCount, action))

        // fleetSizePieData
        .addCase(fetchFleetSizePieData.pending, (state) => handlePending(state.fleetSizePieData))
        .addCase(fetchFleetSizePieData.fulfilled, (state, action) => handleFulfilled(state.fleetSizePieData, action))
        .addCase(fetchFleetSizePieData.rejected, (state, action) => handleRejected(state.fleetSizePieData, action))

        // offRoadVehiclesData
        .addCase(fetchOffRoadVehiclesData.pending, (state) => handlePending(state.offRoadVehiclesData))
        .addCase(fetchOffRoadVehiclesData.fulfilled, (state, action) => handleFulfilled(state.offRoadVehiclesData, action))
        .addCase(fetchOffRoadVehiclesData.rejected, (state, action) => handleRejected(state.offRoadVehiclesData, action))

        //aumPieData
        .addCase(fetchAumPieData.pending, (state) => handlePending(state.aumPieData))
        .addCase(fetchAumPieData.fulfilled, (state, action) => handleFulfilled(state.aumPieData, action))
        .addCase(fetchAumPieData.rejected, (state, action) => handleRejected(state.aumPieData, action))

        // vehicleAnalyticsData
        .addCase(fetchVehicleAnalyticsData.pending, (state) => handlePending(state.vehicleAnalyticsData))
        .addCase(fetchVehicleAnalyticsData.fulfilled, (state, action) => handleFulfilled(state.vehicleAnalyticsData, action))
        .addCase(fetchVehicleAnalyticsData.rejected, (state, action) => handleRejected(state.vehicleAnalyticsData, action))

        // totalDistanceRunGraph
        .addCase(fetchTotalDistanceRunGraph.pending, (state) => handlePending(state.totalDistanceRunGraph))
        .addCase(fetchTotalDistanceRunGraph.fulfilled, (state, action) => handleFulfilled(state.totalDistanceRunGraph, action))
        .addCase(fetchTotalDistanceRunGraph.rejected, (state, action) => handleRejected(state.totalDistanceRunGraph, action))

        //getTopFiveCustomersTableData
        .addCase(fetchTopFiveCustomers.pending, (state) => handlePending(state.getTopFiveCustomersTableData))
        .addCase(fetchTopFiveCustomers.fulfilled, (state, action) => handleFulfilled(state.getTopFiveCustomersTableData, action))
        .addCase(fetchTopFiveCustomers.rejected, (state, action) => handleRejected(state.getTopFiveCustomersTableData, action))

        //getTopFiveCitiesTableData
        .addCase(fetchTopFiveCities.pending, (state) => handlePending(state.getTopFiveCitiesTableData))
        .addCase(fetchTopFiveCities.fulfilled, (state, action) => handleFulfilled(state.getTopFiveCitiesTableData, action))
        .addCase(fetchTopFiveCities.rejected, (state, action) => handleRejected(state.getTopFiveCitiesTableData, action))

        // filters get request
       .addCase(fetchFilters.pending, (state) => handlePending(state.filters))
       .addCase(fetchFilters.fulfilled, (state, action) => handleFulfilled(state.filters,action))
       .addCase(fetchFilters.rejected, (state, action) => handleRejected(state.filters, action))

    //    getTopFiveOEMTableData
    .addCase(fetchTopFiveOEM.pending, (state) => handlePending(state.getTopFiveOEMTableData))
    .addCase(fetchTopFiveOEM.fulfilled, (state, action) => handleFulfilled(state.getTopFiveOEMTableData, action))
    .addCase(fetchTopFiveOEM.rejected, (state, action) => handleRejected(state.getTopFiveOEMTableData, action))

    // fleetGrowthData
    .addCase(fetchFleetGrowthData.pending, (state) => handlePending(state.fleetGrowthData))
    .addCase(fetchFleetGrowthData.fulfilled, (state, action) => handleFulfilled(state.fleetGrowthData, action))
    .addCase(fetchFleetGrowthData.rejected, (state, action) => handleRejected(state.fleetGrowthData, action))

    // getTopFiveDriverTableData
    .addCase(fetchTopFiveDriver.pending, (state) => handlePending(state.getTopFiveDriverTableData))
    .addCase(fetchTopFiveDriver.fulfilled, (state, action) => handleFulfilled(state.getTopFiveDriverTableData, action))
    .addCase(fetchTopFiveDriver.rejected, (state, action) => handleRejected(state.getTopFiveDriverTableData, action))

    // fetchFleetSizeOEMData
    .addCase(fetchFleetSizeOEMData.pending, (state) => handlePending(state.fleetSizeOemData))
    .addCase(fetchFleetSizeOEMData.fulfilled, (state, action) => handleFulfilled(state.fleetSizeOemData, action))
    .addCase(fetchFleetSizeOEMData.rejected, (state, action) => handleRejected(state.fleetSizeOemData, action))

    },
  });
  
  export default dashboardSlice.reducer;
