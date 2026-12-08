import { NodeModel } from "components/Tree/type";
import { FieldPath, Path } from "react-hook-form";
import { Imenu } from "../../../AuthSetting/components/Edit/type";

// #region Irow
export interface RowForm {
  row: Irow;
}

export const nameRow = (field: Path<typeof Erow>): FieldPath<RowForm> =>
  `row.${field}`;

export const Erow = {
  /** 統一編號 */
  taxIdNumber: "taxIdNumber",
  /** 商店代號 */
  memberId: "memberId",
  /** 使用者代號 */
  userId: "userId",
  /** 電子郵件 */
  email: "email",
  /** 手機號碼 */
  mobilePhoneNo: "mobilePhoneNo",
} as const;

export interface Irow {
  [Erow.taxIdNumber]: string;
  [Erow.memberId]: string;
  [Erow.userId]: string;
  [Erow.email]: string;
  [Erow.mobilePhoneNo]: string;
}

export interface IverificationCode extends Irow {
  verificationCode: string;
}

export const useInitRow = (
  taxIdNumber: Irow[typeof Erow.taxIdNumber],
  memberId: Irow[typeof Erow.memberId]
): Irow => ({
  [Erow.taxIdNumber]: taxIdNumber,
  [Erow.memberId]: memberId,
  [Erow.userId]: "",
  [Erow.email]: "",
  [Erow.mobilePhoneNo]: "",
});
// #endregion Irow

// #region API
export type IapiRow = {
  userParam: Irow;
  userTreeDataMenu: NodeModel<Imenu>[];
};
// #endregion API
