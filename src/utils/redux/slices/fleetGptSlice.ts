import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface FleetGPTState {
  sessionId: string | null;
  isHistoryOpen: boolean;
}

const initialState: FleetGPTState = {
  sessionId: null,
  isHistoryOpen: false,
};

const fleetGptSlice = createSlice({
  name: 'fleetGpt',
  initialState,
  reducers: {
    setSessionId: (state, action: PayloadAction<string>) => {
      state.sessionId = action.payload;
    },
    clearSessionId: (state) => {
      state.sessionId = null;
    },
    toggleHistory: (state) => {
      state.isHistoryOpen = !state.isHistoryOpen;
    },
    setHistoryOpen: (state, action: PayloadAction<boolean>) => {
      state.isHistoryOpen = action.payload;
    },
  },
});

export const { setSessionId, clearSessionId, toggleHistory, setHistoryOpen } = fleetGptSlice.actions;
export default fleetGptSlice.reducer; 