import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuditDetailsResponse, AuditListResponse } from '../../../utils/types/api.types';
import { buildFilters, getUrlParams } from '../../methods/methods';
export type Option = {
  label: string;
  value: string | number;
};
export type AuditFilters = {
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
};

type AuditState = {
  filters: AuditFilters;
  isFilterOpen: boolean;
  auditDetails: AuditDetailsResponse['data'] | null;
  auditList: {
    data: AuditListResponse['data']['data'];
    totalCount: number;
  } | null;
  appliedFilterString: string;
  imageModal: {
    show: boolean;
    src: string;
    title: string;
  } | null;
  commentDrawer: {
    show: boolean;
    parameter: string;
    auditId: string;
    componentId?: string | boolean;
    modelId?: string;
  } | null;
  refetchAuditDetails: boolean;
  refetchAuditReview: boolean;
  refetchAudits: boolean;
};

const initialState: AuditState = {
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
  },

  auditDetails: null,
  appliedFilterString: '',
  imageModal: null,
  commentDrawer: {
    show: false,
    parameter: '',
    auditId: '',
    componentId: '',
    modelId: '',
  },
  refetchAuditDetails: false,
  refetchAuditReview: false,
  refetchAudits: false,
  auditList: null,
};

const auditSlice = createSlice({
  name: 'audit',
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
    setFilters: (state, action: PayloadAction<Partial<AuditFilters>>) => {
      state.filters = {
        ...state.filters,
        ...action.payload,
      };
    },
    setAuditDetails: (state, action: PayloadAction<AuditDetailsResponse['data']>) => {
      state.auditDetails = action.payload;
    },
    setAppliedFilterString: (state) => {
      state.appliedFilterString = buildFilters(state.filters);
    },
    setImageModal: (state, action: PayloadAction<{ show: boolean; src: string; title: string }>) => {
      state.imageModal = action.payload;
    },
    setCommentDrawer: (
      state,
      action: PayloadAction<{
        show: boolean;
        parameter: string;
        auditId: string;
        componentId?: string | boolean;
        modelId?: string;
      }>,
    ) => {
      state.commentDrawer = action.payload;
    },
    setRefetchAuditDetails: (state, action: PayloadAction<boolean>) => {
      state.refetchAuditDetails = action.payload;
    },
    setRefetchAuditReview: (state, action: PayloadAction<boolean>) => {
      state.refetchAuditReview = action.payload;
    },
    setRefetchAudits: (state, action: PayloadAction<boolean>) => {
      state.refetchAudits = action.payload;
    },

    initializeFiltersFromUrl: (state) => {
      const urlParams = getUrlParams();

      // Ignore non-filter params that might be present in the URL (e.g., tab, pagination helpers)
      const sanitizedParams = Object.fromEntries(
        Object.entries(urlParams).filter(([key]) => !['tab', 'from', 'count', 'audit_type'].includes(key)),
      ) as Partial<AuditFilters>;

      state.filters = {
        ...initialState.filters,
        ...sanitizedParams,
      };
      state.appliedFilterString = buildFilters(sanitizedParams);
    },
    setAuditListData: (state, action: PayloadAction<AuditListResponse['data']>) => {
      state.auditList = {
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
  setAuditDetails,
  setAppliedFilterString,
  setImageModal,
  setCommentDrawer,
  setRefetchAuditDetails,
  setRefetchAuditReview,
  setRefetchAudits,
  initializeFiltersFromUrl,
  setAuditListData,
} = auditSlice.actions;

export default auditSlice.reducer;
