import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  showCreateServiceRequestModal: false,
  showFiltersModal: false,
  showServiceDueFiltersModal: false,
  showAddSGModal: false,
  filters: {
    vehicle_number: '',
    model_id: [], //multi
    city: '',
    tranche: '',
    fleet_req_id: null, //number
    cust_id: null, //number
    request_type: null, //enum
    vehicle_category: null, //enum
  },
};

const serviceSlice = createSlice({
  name: 'service',
  initialState,
  reducers: {
    setShowCreateServiceRequestModal: (state, action) => {
      state.showCreateServiceRequestModal = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.filters.vehicle_number = action.payload;
    },
    setShowFiltersModal: (state, action) => {
      state.showFiltersModal = action.payload;
    },
    setShowServiceDueFiltersModal: (state, action) => {
      state.showServiceDueFiltersModal = action.payload;
    },
    setShowAddSGModal: (state, action) => {
      state.showAddSGModal = action.payload;
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
  },
});

export const {
  setShowCreateServiceRequestModal,
  setSearchQuery,
  setShowFiltersModal,
  setFilters,
  clearFilters,
  setShowAddSGModal,
  setShowServiceDueFiltersModal,
} = serviceSlice.actions;

export default serviceSlice.reducer;
