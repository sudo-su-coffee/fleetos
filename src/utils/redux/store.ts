import {
  Action,
  AnyAction,
  configureStore,
  isFulfilled,
  isPending,
  isRejectedWithValue,
  Middleware,
  MiddlewareAPI,
  ThunkAction,
} from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE } from 'redux-persist';
import persistReducer from 'redux-persist/es/persistReducer';
import storage from 'redux-persist/lib/storage';
import { aiApi } from './api/aiService';
import { batteryApi } from './api/batteryService';
import { serviceApi } from './api/modules/serviceApi';
import { nestApi } from './api/nestService';
import { v2Api } from './api/v2Service';
import { rootReducer, RootReducer } from './rootReducer';

const persistConfig = {
  key: 'root',
  storage: storage,
  debug: process.env.NODE_ENV === `development`,
  whitelist: ['insuranceClaim', 'existingmodel', 'customer', 'addModel', 'sidebar'], //to get useful logging
};
const persistedReducer = persistReducer<RootReducer>(persistConfig, rootReducer);

/**
 * Log a warning and show a toast!
 */
export const rtkQueryErrorLogger: Middleware = (api: MiddlewareAPI) => (next) => (action) => {
  // console.log("action error logger", action);
  if (isPending(action)) {
    // console.log("toast action is pending", action, action.meta.requestId);
    // toast.loading("Saving...", {
    //   id: action.meta.requestId,
    // });
    // toast.loading("Loading...", {
    //   toastId: action.meta.requestId,
    // });
  }
  // RTK Query uses `createAsyncThunk` from redux-toolkit under the hood, so we're able to utilize these matchers!
  if (isRejectedWithValue(action)) {
    // console.warn("toast action rejected!", action, action.meta.requestId);
    // toast.error(
    //   action.payload.message ??
    //     "Something went wrong! Please try again later.",
    //   {
    //     id: action.meta.requestId,
    //   }
    // );
    // toast.update(action.meta.requestId, {
    //   type: "error",
    //   render: action.error,
    // });
  } else if (isRejectedAction(action as any)) {
    toast.dismiss(action.meta.requestId);
  }
  if (isFulfilled(action)) {
    // console.log("toast action fulfilled", action, action.meta.requestId);
    // toast.success(action.payload.message ?? "Saved", {
    //   id: action.meta.requestId,
    // });
  }
  return next(action);
};

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat([
      nestApi.middleware,
      v2Api.middleware,
      serviceApi.middleware,
      aiApi.middleware,
      batteryApi.middleware,
      rtkQueryErrorLogger,
    ]),
  devTools: process.env.NODE_ENV === 'development' ? true : false,
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<ReturnType, RootState, unknown, Action<string>>;

export interface RejectedAction extends Action {
  error: Error;
}

export function isRejectedAction(action: AnyAction): action is RejectedAction {
  return action.type.endsWith('rejected');
}
