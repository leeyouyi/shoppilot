import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IloginInfo, initLoginInfo } from "features/api/loginApi/type";

import type { RootState } from "store";

export const loginInfoSlice = createSlice({
  name: "loginInfo",
  initialState: initLoginInfo,
  reducers: {
    setLoginInfo: (_, action: PayloadAction<IloginInfo>) => action.payload,
    updateLoginInfo: (state, action: PayloadAction<Partial<IloginInfo>>) => ({
      ...state,
      ...action.payload,
    }),
  },
});

export const { setLoginInfo, updateLoginInfo } = loginInfoSlice.actions;

export const selectLoginInfo = (state: RootState) => state.loginInfo;

export default loginInfoSlice.reducer;
