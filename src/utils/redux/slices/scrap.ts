import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type ModalType = 'revert' | 'upload' | 'view' | 'filter' | 'markAsScrap';

interface ScrapState {
  modals: Record<ModalType, boolean>;
  filterData: {
    search: string;
    page: number;
    limit: number;
  };
  markAsScrap:boolean;
  steps: {
    total: number;
    current: number;
  };
  rcFile: {
    rcFileName: string;
    rcFileData: File | null;
    rcUploadData: any[];
    rcUploadUrl?: null | string
  };
  scrapFile: {
    scrapFileName: string;
    scrapFileData: File | null;
    scrapUploadData: any[];
    scrapUploadUrl?: null | string
  };
  invoiceFile: {
    invoiceFileName: string;
    invoiceFileData: File | null;
    invoiceUploadData: any[];
    invoiceUploadUrl?: null | string;
    prefix?: null | string;
  };
  vehicleData: {
    vehicleId: string;
    reg_no?:string
    [key: string]: any;
  },
}

const initialState: ScrapState = {
  modals: {
    revert: false,
    upload: false,
    view: false,
    filter: false,
    markAsScrap: false,
  },
  markAsScrap: false,
  filterData: {
    search: '',
    page: 1,
    limit: 10,
  },
  steps: {
    total: 0,
    current: 0,
  },
  rcFile: {
    rcFileName: '',
    rcFileData: null,
    rcUploadData: [],
    rcUploadUrl:null
  },
  scrapFile: {
    scrapFileName: '',
    scrapFileData: null,
    scrapUploadData: [],
    scrapUploadUrl: null
  },
  invoiceFile: {
    invoiceFileName: '',
    invoiceFileData: null,
    invoiceUploadData: [],
    invoiceUploadUrl: null,
    prefix: null
  },
  vehicleData : {
    vehicleId: '',
    reg_no:''
  }
};

const scrapSlice = createSlice({
  name: 'scrap',
  initialState,
  reducers: {
    toggleMarkAsScrap(state, action: PayloadAction<boolean>) {
      state.markAsScrap = action.payload;
    },
    toggleModalOpen(state, action: PayloadAction<{ modalType: ModalType; isOpen: boolean }>) {
      // Reset all modals to false first
      Object.keys(state.modals).forEach((key) => (state.modals[key as ModalType] = false));

      // Then open the target modal if isOpen is true
      if (action.payload.isOpen) {
        state.modals[action.payload.modalType] = true;
      }
    },
    resetAllModals(state) {
      Object.keys(state.modals).forEach((key) => (state.modals[key as ModalType] = false));
    },
    setFilterData(state, action: PayloadAction<{ search: string; page: number; limit: number }>) {
      state.filterData = action.payload;
    },
    resetFilterData(state) {
      state.filterData = initialState.filterData;
    },
    updateCurrentStep(state, action: PayloadAction<{ total: number; current: number }>) {
      state.steps.total = action.payload.total;
      state.steps.current = action.payload.current;
    },

    updateRcCertificate(
      state,
      action: PayloadAction<{ rcFileName: string; rcFileData: File | null; rcUploadData: any[]; rcUploadUrl: string }>,
    ) {
      state.rcFile = action.payload;
    },
    updateScrapCertificate(
      state,
      action: PayloadAction<{ scrapFileName: string; scrapFileData: File | null; scrapUploadData: any[]; scrapUploadUrl: string }>,
    ) {
      state.scrapFile = action.payload;
    },
    updateInvoiceCertificate(
      state,
      action: PayloadAction<{ invoiceFileName: string; invoiceFileData: File | null; invoiceUploadData: any[]; invoiceUploadUrl: string, prefix: string }>,
    ) {
      state.invoiceFile = action.payload;
    },

    resetCertificate(state){
      state.rcFile = {
        rcFileName: '',
        rcFileData: null,
        rcUploadData: [],
        rcUploadUrl:null
      };
      state.scrapFile =  {
        scrapFileName: '',
        scrapFileData: null,
        scrapUploadData: [],
        scrapUploadUrl:null
      }
      state.invoiceFile = {
        invoiceFileName: '',
        invoiceFileData: null,
        invoiceUploadData: [],
        invoiceUploadUrl: null,
        prefix: null
      }
    },
    setVehicleData(state, action: PayloadAction<{ vehicles: {
      vehicleId: string;
      reg_no?:string
      [key: string]: any;
    } }>) {
      state.vehicleData = action.payload.vehicles;
    },
  },
});

export const {
  toggleModalOpen,
  toggleMarkAsScrap,
  resetAllModals,
  setFilterData,
  resetFilterData,
  updateCurrentStep,
  updateRcCertificate,
  updateScrapCertificate,
  setVehicleData,
  resetCertificate,
  updateInvoiceCertificate
} = scrapSlice.actions;
export default scrapSlice.reducer;
