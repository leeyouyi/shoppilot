import Erole from './enum';

// #region Idetail
export interface DetailForm {
  detail: Idetail[];
}

export const Edetail = {
  id: 'id',
  /** 項目編號 */
  itemNumber: 'itemNumber',
  /** 角色id */
  roleId: 'roleId',
  /** 角色名稱 */
  role: 'role',
} as const;

export interface Idetail {
  [Edetail.id]: string;
  [Edetail.itemNumber]: string;
  [Edetail.roleId]: Erole;
  [Edetail.role]: string;
}
// #endregion Idetail
