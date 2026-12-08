import { IgetCaptcha } from "features/api/commonApi";
import { FieldPath } from "react-hook-form";

export const EnumMaster = {
  /** 統編 */
  taxIdNumber: "taxIdNumber",
  /** 商店代號 */
  memberId: "memberId",
  securePwd: "securePwd",
  rememberUserId: "rememberUserId",
  answer: "answer",
  /** 使用者代號 */
  userId: "userId",
} as const;

export interface Imaster {
  [EnumMaster.taxIdNumber]: string;
  [EnumMaster.memberId]: string;
  [EnumMaster.securePwd]: string;
  [EnumMaster.rememberUserId]: boolean;
  [EnumMaster.answer]: string;
  [EnumMaster.userId]: string;
}

export interface LoginState {
  master: Imaster;
  showPwd: boolean;
  pwdShow: boolean;
  errorMsg: string;
  captchaObj: IgetCaptcha;
}

export interface LoginForm {
  master: Imaster;
}

export const nameMaster = (
  field: FieldPath<typeof EnumMaster>
): FieldPath<LoginForm> => `master.${field}`;
