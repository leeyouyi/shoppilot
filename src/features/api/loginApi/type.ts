export interface IgetRemember {
  taxIdNumber: string;
  memberId: string;
  userId: string;
}
export interface IloginRequest {
  taxIdNumber: string;
  memberId: string;
  securePwd: string;
  answer: string;
  id: string;
  userId: string;
  rememberUserId: boolean;
  userInfo?: string;
}

export interface IloginInfo {
  isMerchantAdmin: boolean;
  marketingName: string;
  merchantAccount: string;
  merchantName: string;
  passwordChanged: boolean;
  passwordExpireDate: string;
  passwordExpireIn10Days: boolean;
  passwordExpired: boolean;
  passwordExpireDays: number;
  taxIdNumber: string;
  userId: string;
  memberId: string;
  userInfo: string;
}

export const initLoginInfo: IloginInfo = {
  isMerchantAdmin: false,
  marketingName: "",
  merchantAccount: "",
  merchantName: "",
  passwordChanged: false,
  passwordExpireDate: "",
  passwordExpireIn10Days: false,
  passwordExpired: false,
  taxIdNumber: "",
  userId: "",
  passwordExpireDays: 0,
  memberId: "",
  userInfo: "",
};

export interface IforgetPasswordRequest {
  taxIdNumber: string;
  userId: string;
  email: string;
}
