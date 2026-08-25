import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InspectionListResponse } from '../../../utils/types/api.types';
import { buildFilters, getUrlParams } from '../../methods/methods';

export type Option = {
  label: string;
  value: string | number;
};

export type InspectionFilters = {
  audit_location: Option | null;
  cust_id: Option | null;
  audit_status: Option | null;
  model_ids: Option | null;
  auditor_id: Option | null;
  audit_start_date: string | null;
  audit_end_date: string | null;
  search_query: string | null;
  wheel_type: Option | null;
  assignment_type: string | null;
  review_status: Option | null;
  touchpoints: Option | null;
};

type InspectionState = {
  filters: InspectionFilters;
  isFilterOpen: boolean;
  inspectionList: {
    data: InspectionListResponse['data']['data'];
    totalCount: number;
  } | null;
  appliedFilterString: string;
  refetchInspections: boolean;
};

const initialState: InspectionState = {
  isFilterOpen: false,
  filters: {
    audit_location: null,
    cust_id: null,
    audit_status: null,
    model_ids: null,
    auditor_id: null,
    audit_start_date: null,
    audit_end_date: null,
    search_query: null,
    wheel_type: null,
    assignment_type: null,
    review_status: null,
    touchpoints: null,
  },
  inspectionList: null,
  appliedFilterString: '',
  refetchInspections: false,
};

const inspectionSlice = createSlice({
  name: 'inspection',
  initialState,
  reducers: {
    setFilterOpen: (state, action: PayloadAction<boolean>) => {
      state.isFilterOpen = action.payload;
    },
    toggleFilter: (state) => {
      state.isFilterOpen = !state.isFilterOpen;
    },
    resetFilters: (state) => {
      state.filters = initialState.filters;
    },
    setFilters: (state, action: PayloadAction<Partial<InspectionFilters>>) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },
    setAppliedFilterString: (state) => {
      state.appliedFilterString = buildFilters(state.filters);
    },
    setRefetchInspections: (state, action: PayloadAction<boolean>) => {
      state.refetchInspections = action.payload;
    },
    initializeFiltersFromUrl: (state) => {
      const urlParams = getUrlParams();

      // Ignore non-filter params that might be present in the URL (e.g., tab, pagination helpers)
      const sanitizedParams = Object.fromEntries(
        Object.entries(urlParams).filter(([key]) => !['tab', 'from', 'count'].includes(key)),
      ) as Partial<InspectionFilters>;

      state.filters = {
        ...initialState.filters,
        ...sanitizedParams,
      };
      state.appliedFilterString = buildFilters(sanitizedParams);
    },
    setInspectionListData: (state, action: PayloadAction<InspectionListResponse['data']>) => {
      state.inspectionList = {
        data: action.payload.data,
        totalCount: action.payload.totalCount,
      };
    },
  },
});

export const {
  setFilterOpen,
  toggleFilter,
  resetFilters,
  setFilters,
  setAppliedFilterString,
  setRefetchInspections,
  initializeFiltersFromUrl,
  setInspectionListData,
} = inspectionSlice.actions;

export default inspectionSlice.reducer;

