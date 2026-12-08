import {
  configureStore,
  ThunkAction,
  Action,
  combineReducers,
} from '@reduxjs/toolkit';
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storageSession from 'redux-persist/lib/storage/session';
import commonSlice from 'features/common/commonSlice';
import emptySplitApi from 'features/api/emptySplitApi';
import notifySlice from 'features/notify/notifySlice';
import counterReducer from '../features/counter/counterSlice';
import userInfoReducer from '../features/user/userInfoSlice';
import loginInfoReducer from '../features/loginInfo/loginInfoSlice';

const reducers = combineReducers({
  counter: counterReducer,
  notify: notifySlice,
  userInfo: userInfoReducer,
  loginInfo: loginInfoReducer,
  common: commonSlice,
  [emptySplitApi.reducerPath]: emptySplitApi.reducer,
});

// const rootReducers = (state: any, action: Action) => {
//   // [登出] 清空store.state
//   if (action.type === 'user/logout') {
//     // eslint-disable-next-line no-param-reassign
//     state = undefined;
//   }

//   return reducers(state, action);
// };

/**
 * blacklist說明: 預期重新整理後，不顯示LoadingMask，故將common加入黑名單，不放入sessionStorage中
 */
const persistConfig = {
  key: 'root',
  storage: storageSession,
  blacklist: ['common', 'notify'],
};

const persistedReducer = persistReducer(persistConfig, reducers);
// const persistedReducer = persistReducer(persistConfig, rootReducers);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(emptySplitApi.middleware),
  devTools: process.env.NODE_ENV !== 'production',
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
