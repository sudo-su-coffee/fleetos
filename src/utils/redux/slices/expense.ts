import { ExpenseFilterState } from '@/pages/Expenses/components/ExpenseAction/Filter/ExpenseFilter';
import { createSlice } from '@reduxjs/toolkit';

export type ExpenseTypeDataOptions = {
  label: string;
  value: number;
  hasBillType: boolean;
  [key: string]: any;
};

export type ExpenseState = {
  isAddExpenseModalOpen: boolean;
  validateVehicleResponse: {
    vehicleIds: string[];
    vehicleIdsWithCostMapping: Record<string, number>;
    vehiclesWithoutCost: Record<string, string>;
  } | null;
  expenseVehicleIds: string[];
  expenseUsagesFrequency: {
    data: {
      valid: string[];
      errors: string[];
    };
  };
  hasBillType: boolean;
  expenseTypeDataOptions: ExpenseTypeDataOptions[];
  refetchExpenseTable: boolean; // Flag to trigger refetch
  toggleFilter: boolean,
  filters: ExpenseFilterState
};
const initialState: ExpenseState = {
  isAddExpenseModalOpen: false,
  validateVehicleResponse: null,
  expenseVehicleIds: [],
  expenseUsagesFrequency: {
    data: {
      valid: [],
      errors: [],
    },
  },
  hasBillType: false,
  expenseTypeDataOptions: [],
  refetchExpenseTable: false,
  toggleFilter: false,
  filters:{
    billType: null,
    tranche: null,
    status: null,
    custId: null,
    expenseCostType: null,
  }
};

const expenseSlice = createSlice({
  name: 'expense',
  initialState,
  reducers: {
    setIsAddExpenseModalOpen: (state, action) => {
      state.isAddExpenseModalOpen = action.payload;
    },
    setExpenseVehicleIds: (state, action) => {
      state.expenseVehicleIds = action.payload;
    },
    setValidateVehicleResponse: (state, action) => {
      state.validateVehicleResponse = action.payload;
    },
    setExpenseUsagesFrequency: (state, action) => {
      state.expenseUsagesFrequency = action.payload;
    },
    setHasBillType: (state, action) => {
      state.hasBillType = action.payload;
    },
    setExpenseType: (state, action) => {
      state.expenseTypeDataOptions = action.payload;
    },
    triggerExpenseTableRefetch: (state) => {
      state.refetchExpenseTable = !state.refetchExpenseTable;
    },
    toggleExpenseFilter : (state, action) => {
      state.toggleFilter = action.payload
    },
    setExpFilterData: (state, action) => {
      state.filters = action.payload
    },
  },
});

export const {
  setIsAddExpenseModalOpen,
  setExpenseVehicleIds,
  setExpenseUsagesFrequency,
  setHasBillType,
  setExpenseType,
  setValidateVehicleResponse,
  triggerExpenseTableRefetch,
  toggleExpenseFilter,
  setExpFilterData,
} = expenseSlice.actions;
export default expenseSlice.reducer;
