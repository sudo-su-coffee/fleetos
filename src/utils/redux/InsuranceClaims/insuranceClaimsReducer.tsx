import { createSlice } from "@reduxjs/toolkit";
import { InsuranceClaim } from "../../../data/Tabledata";

interface InitialState {
    selectedRows: InsuranceClaim[];
    selectedTab: string;
    shouldImportCsv: boolean;
    shouldSendToIp: boolean;
    clearSelectedRows: boolean;
    isSearching: boolean;
    currentTab: number;
    searchText: string;
    showCsvUploadModal: boolean;
}
const initialState: InitialState = {
    selectedRows: [],
    selectedTab: "New",
    shouldImportCsv: false,
    shouldSendToIp: false,
    clearSelectedRows: false,
    isSearching: false,
    searchText: "",
    showCsvUploadModal: false,
    currentTab: 0,
}

const InsuranceClaimSlice = createSlice({
    name: 'insuranceClaim',
    initialState,
    reducers: {
        changeTab(state, action) {
            state.selectedTab = action.payload;
        },
        updateSelectedRows(state, action) {
            state.selectedRows = action.payload;
        },
        canImportCsv(state, action) {
            state.shouldImportCsv = action.payload.expected === action.payload.got;
        },
        canSendToIp(state, action) {
            state.shouldSendToIp = action.payload.expected === action.payload.got;
        },
        canClearSelectedRows(state, action) {
            state.clearSelectedRows = action.payload;
        },
        updateSearchText(state, action) {
            state.isSearching = action.payload.isSearching ?? true;
            state.searchText = action.payload.searchText;
        },
        canShowCsvUploadModal(state, action) {
            state.showCsvUploadModal = action.payload;
        },
        setCurrentTab(state, action) {
            state.currentTab = action.payload;
        }
    },
})

export const { changeTab, updateSelectedRows, canImportCsv, canSendToIp, canClearSelectedRows, updateSearchText, canShowCsvUploadModal, setCurrentTab } = InsuranceClaimSlice.actions;
export default InsuranceClaimSlice.reducer;