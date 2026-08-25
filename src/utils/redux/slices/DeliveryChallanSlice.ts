import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface metaData  {
        overAllMetaData?: {
          recovery?: {
            connected: number | null;
            disconnected: number | null;
            all: number;
            exempted: number | null;
          };
          repossessed?: {
            connected: number | null;
            disconnected: number | null;
            all: number;
          };
          "refurbishment-pending"?: {
            connected: number | null;
            disconnected: number | null;
            all: number;
          };
          refurbished?: {
            connected: number | null;
            disconnected: number | null;
            all: number;
          };
        };
}
interface deliveryChallan {
  metaDataOf4R: metaData ;
}

const initialState: deliveryChallan = {
  metaDataOf4R: {
    overAllMetaData: {
      recovery: {
        connected: 0,
        disconnected: 0,
        all: 0,
        exempted: 0,
      },
      repossessed: {
        connected: null,
        disconnected: null,
        all: 0,
      },
      "refurbishment-pending": {
        connected: null,
        disconnected: null,
        all: 0,
      },
      refurbished: {
        connected: null,
        disconnected: null,
        all: 0,
      },
    }
  }
};

const deliveryChallanSlice = createSlice({
  name: 'delivery-challan',
  initialState,
  reducers: {
    setMetaData: (state, action) => {
      state.metaDataOf4R = action.payload;
    },
  },
});

export const { setMetaData } = deliveryChallanSlice.actions;
export default deliveryChallanSlice.reducer;
