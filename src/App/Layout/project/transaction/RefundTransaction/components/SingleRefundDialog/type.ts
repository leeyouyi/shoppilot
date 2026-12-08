import { IqueryReturnCancelDtl } from "features/api/transactionApi/type";
import { EnumTransStatus } from "hooks/common/useGetEnumOpTrs";
import { EnumSingleRefundData } from "./enum";

/** 退款編輯的資料 */
export interface IsingleRefundData {
  /** 金額 */
  [EnumSingleRefundData.returnAmount]: string;
  /** 退貨說明 */
  [EnumSingleRefundData.returnDescription]: string;
}
export interface RefundDetailDialogProps {
  /** 訂單狀態 */
  processStatus: EnumTransStatus | string;
  /** 是否打開 */
  _show: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
  _showDialog: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
  /** 訂單編號 */
  orderNo: string;

  _rowData: [
    IqueryReturnCancelDtl,
    React.Dispatch<React.SetStateAction<IqueryReturnCancelDtl>>
  ];
}

export interface DialogForm {
  master: IsingleRefundData;
}
