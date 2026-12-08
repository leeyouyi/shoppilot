import { createSlice } from '@reduxjs/toolkit';
import type { RootState } from 'store';

export interface CommonState {
  /** Loading 數量 */
  loadingCount: number;
  /** 重設使用者資訊的 key */
  resetUserInfoKey: number;
}

const initialState: CommonState = {
  loadingCount: 0,
  resetUserInfoKey: -1,
};

export const commonSlice = createSlice({
  name: 'common',
  initialState,
  reducers: {
    showLoading: (state) => {
      state.loadingCount += 1;
    },
    closeLoading: (state) => {
      state.loadingCount -= 1;
    },
    resetUserInfo: (state) => {
      state.resetUserInfoKey += 1;
    },
  },
});

export const { showLoading, closeLoading, resetUserInfo } = commonSlice.actions;

export const selectLoadingCount = (state: RootState) =>
  state.common.loadingCount;
export const selectResetUserInfoKey = (state: RootState) =>
  state.common.resetUserInfoKey;

export default commonSlice.reducer;
