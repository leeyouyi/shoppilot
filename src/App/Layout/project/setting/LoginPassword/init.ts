import { FieldPath } from 'react-hook-form';

// #region changePwd
export enum EnumChangePwdMaster {
  /** 輸入原密碼 */
  oldPassword = 'oldPassword',
  /** 輸入新密碼 */
  newPassword = 'newPassword',
  /** 再次輸入新密碼 */
  confirmedNewPassword = 'confirmedNewPassword',
  /** 驗證碼 */
  // validateToken = 'validateToken',
}

export interface IchangePwdMaster {
  [EnumChangePwdMaster.oldPassword]: string;
  [EnumChangePwdMaster.newPassword]: string;
  [EnumChangePwdMaster.confirmedNewPassword]: string;
  // [EnumChangePwdMaster.validateToken]: string;
}

export const useInitChangePwdMaster = (): IchangePwdMaster => ({
  [EnumChangePwdMaster.oldPassword]: '',
  [EnumChangePwdMaster.newPassword]: '',
  [EnumChangePwdMaster.confirmedNewPassword]: '',
  // [EnumChangePwdMaster.validateToken]: '',
});
// #endregion changePwd

// #region TransactionPwd
export enum EnumTransactionPwdMaster {
  /** 輸入原密碼 */
  oldPassword = 'oldPassword',
  /** 輸入新密碼 */
  newPassword = 'newPassword',
  /** 再次輸入新密碼 */
  confirmedNewPassword = 'confirmedNewPassword',
}

export interface ItransactionPwdMaster {
  [EnumTransactionPwdMaster.oldPassword]: string;
  [EnumTransactionPwdMaster.newPassword]: string;
  [EnumTransactionPwdMaster.confirmedNewPassword]: string;
}

export const useInitTransactionPwdMaster = (): ItransactionPwdMaster => ({
  [EnumTransactionPwdMaster.oldPassword]: '',
  [EnumTransactionPwdMaster.newPassword]: '',
  [EnumTransactionPwdMaster.confirmedNewPassword]: '',
});
// #endregion changePwd

export interface LoginPasswordFrom {
  master: IchangePwdMaster;
}

export const nameMaster = (
  field: FieldPath<typeof EnumTransactionPwdMaster>,
): FieldPath<LoginPasswordFrom> => `master.${field}`;
