import { NodeModel } from "components/Tree/type";
import { FieldPath, Path } from "react-hook-form";
import Erole from "../../enum";

// #region Imenu

export const Emenu = {
  /** 功能名稱 */
  functionName: "functionName",
  /** 功能路徑 */
  functionPath: "functionPath",
  /** 圖示名稱 */
  iconName: "iconName",
  /** 功能排序 */
  menuOrder: "menuOrder",
  /** 是否刪除 */
  isDeleted: "isDeleted",
  /** 是否選取 */
  isSelected: "isSelected",
  /** 是否選取 */
  isDisabled: "isDisabled",
  /** 使用者email */
  email: "email",
  /** 使用者手機號碼 */
  mobilePhoneNo: "mobilePhoneNo",
} as const;

export interface Imenu {
  [Emenu.functionName]: string;
  [Emenu.functionPath]: string;
  [Emenu.iconName]: string;
  [Emenu.menuOrder]: string;
  [Emenu.isDeleted]: boolean;
  [Emenu.isSelected]: boolean;
  [Emenu.isDisabled]: boolean;
  [Emenu.email]: string;
  [Emenu.mobilePhoneNo]: string;
}
// #endregion Imenu

// #region Irow
export interface RowForm {
  row: Irow;
}

export const nameRow = (field: Path<typeof Erow>): FieldPath<RowForm> =>
  `row.${field}`;

export const Erow = {
  /** 統編 */
  taxIdNumber: "taxIdNumber",
  /** 角色id */
  roleId: "roleId",
  /** 角色名稱 */
  role: "role",
} as const;

export interface Irow {
  [Erow.taxIdNumber]: string;
  [Erow.roleId]: Erole;
  [Erow.role]: string;
}

export const useInitRow = (): Irow => ({
  [Erow.taxIdNumber]: "",
  [Erow.roleId]: Erole.使用者,
  [Erow.role]: "",
});
// #endregion Irow

// #region API
export type IapiRow = Irow & {
  menuData: NodeModel<Imenu>[];
};
// #endregion API
