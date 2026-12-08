// #region Idetail
export interface DetailForm {
  detail: Idetail[];
}

export const Edetail = {
  id: "id",
  /** 商店代號 */
  memberId: "memberId",
  /** 使用者代號 */
  userId: "userId",
  /** 使用者角色 */
  authRole: "authRole",
  /** 角色權限 */
  authStatus: "authStatus",
  /** 統一編號 */
  taxIdNumber: "taxIdNumber",
  /** 使用者信箱 */
  email: "email",
  /** 更新日期 */
  updateDate: "updateDate",
  /** 選單設定 */
  menuSettingOn: "menuSettingOn",
  /** 刪除 */
  deleteUserOn: "deleteUserOn",
  /** 設定為最高管理員 */
  setIsPowerAdminOn: "setIsPowerAdminOn",
  /** 設定為使用者 */
  setGeneralUserOn: "setGeneralUserOn",
} as const;

export interface Idetail {
  [Edetail.id]: string;
  [Edetail.memberId]: string;
  [Edetail.userId]: string;
  [Edetail.authRole]: string;
  [Edetail.authStatus]: string;
  [Edetail.taxIdNumber]: string;
  [Edetail.email]: string;
  [Edetail.updateDate]: string;
  [Edetail.menuSettingOn]: boolean;
  [Edetail.deleteUserOn]: boolean;
  [Edetail.setIsPowerAdminOn]: boolean;
  [Edetail.setGeneralUserOn]: boolean;
}
// #endregion Idetail
