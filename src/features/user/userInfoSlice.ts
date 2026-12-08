import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { initUserInfo, IuserInfo } from "hooks/merchant/useGetUserInfo";
import type { RootState } from "store";

export const userInfoSlice = createSlice({
  name: "userInfo",
  initialState: initUserInfo,
  reducers: {
    setUserInfo: (_, action: PayloadAction<IuserInfo>) => action.payload,
    updateUserInfo: (state, action: PayloadAction<Partial<IuserInfo>>) => ({
      ...state,
      ...action.payload,
    }),
  },
});

export const { setUserInfo, updateUserInfo } = userInfoSlice.actions;

export const selectUserInfo = (state: RootState) => state.userInfo;

export default userInfoSlice.reducer;
