import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { NotifyToastProps } from "components/NotifyToast";
import type { RootState } from "store";

const initialState: NotifyToastProps = {
  show: false,
  header: "",
  title: "",
  message: "",
  autohide: false,
  delay: 0,
  type: "success",
  isGoLogin: false,
};

export type NotifyPayload = Partial<NotifyToastProps>;

export const notifySlice = createSlice({
  name: "notify",
  initialState,
  reducers: {
    notify: (_, action: PayloadAction<NotifyPayload>) => ({
      ...initialState,
      show: true,
      ...action.payload,
    }),
    closeNotify: () => initialState,
  },
});

export const { notify, closeNotify } = notifySlice.actions;

export const selectNotify = (state: RootState) => state.notify;

export default notifySlice.reducer;
