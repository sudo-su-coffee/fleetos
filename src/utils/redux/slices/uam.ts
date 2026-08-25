import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Auditor, FleetOSAdmin, ParentUser } from '../api/interfaces/api_interface';

interface UamState {
  selectedCustomer: FleetOSAdmin | ParentUser | Auditor | null;
  activeTab: 'users' | 'permissions';
  permissionEmail: string;
  permissionAction: 'add' | 'view' | 'update' | null;
}

const initialState: UamState = {
  selectedCustomer: null,
  activeTab: 'users',
  permissionEmail: '',
  permissionAction: null
};

const uamSlice = createSlice({
  name: 'uam',
  initialState,
  reducers: {
    setSelectedCustomer: (state, action: PayloadAction<FleetOSAdmin | ParentUser | Auditor | null>) => {
      state.selectedCustomer = action.payload;
    },
    setActiveTab: (state, action: PayloadAction<'users' | 'permissions'>) => {
      state.activeTab = action.payload;
    },
    setPermissionEmail: (state, action: PayloadAction<string>) => {
      state.permissionEmail = action.payload;
    },
    setPermissionAction: (state, action: PayloadAction<'add' | 'view' | 'update' | null>) => {
      state.permissionAction = action.payload;
    },
    clearUamState: (state) => {
      state.selectedCustomer = null;
      state.activeTab = 'users';
      state.permissionEmail = '';
      state.permissionAction = null;
    }
  }
});

export const {
  setSelectedCustomer,
  setActiveTab,
  setPermissionEmail,
  setPermissionAction,
  clearUamState
} = uamSlice.actions;
export default uamSlice.reducer; 