import { subDays } from "date-fns";
import { FIRST_PAGE } from "components/Table/consts";
import {
  EnumQryOrdersReturnCancelReqPara,
  EnumQryOrdersReturnCancelReqResult,
  IqryOrdersReturnCancelReqResult,
  IqryOrdersReturnCancelReqDetailResultList,
  IqryOrdersReturnCancelReqPara,
  IbatchReturnSubmissionResult,
} from "features/api/transactionApi/type";
import { EnumTransStatus } from "hooks/common/useGetEnumOpTrs";
import { FieldPath } from "react-hook-form";

// #region Master
export interface Imaster
  extends Omit<
    IqryOrdersReturnCancelReqPara,
    | EnumQryOrdersReturnCancelReqPara.tradingDateStart
    | EnumQryOrdersReturnCancelReqPara.tradingDateEnd
    | EnumQryOrdersReturnCancelReqPara.tradeHistoryDateStart
    | EnumQryOrdersReturnCancelReqPara.tradeHistoryDateEnd
  > {
  [EnumQryOrdersReturnCancelReqPara.tradingDateStart]: Date | null;
  [EnumQryOrdersReturnCancelReqPara.tradingDateEnd]: Date | null;
  [EnumQryOrdersReturnCancelReqPara.tradeHistoryDateStart]: Date | null;
  [EnumQryOrdersReturnCancelReqPara.tradeHistoryDateEnd]: Date | null;
  totalCount: number;
  // transactionPassword: string;
}

export const useInitMaster = (): Imaster => {
  return {
    [EnumQryOrdersReturnCancelReqPara.orderNo]: "",
    [EnumQryOrdersReturnCancelReqPara.tradingDateStart]: subDays(new Date(), 29),
    [EnumQryOrdersReturnCancelReqPara.tradingDateEnd]: new Date(),
    [EnumQryOrdersReturnCancelReqPara.tradeHistoryDateStart]: null,
    [EnumQryOrdersReturnCancelReqPara.tradeHistoryDateEnd]: null,
    [EnumQryOrdersReturnCancelReqPara.status]: EnumTransStatus.尚未退貨,
    [EnumQryOrdersReturnCancelReqPara.taxIdNumber]: "",
    [EnumQryOrdersReturnCancelReqPara.authCode]: "",
    [EnumQryOrdersReturnCancelReqPara.merchantOrderNo]: "",
    [EnumQryOrdersReturnCancelReqPara.page]: FIRST_PAGE,
    [EnumQryOrdersReturnCancelReqPara.pageSize]: 10,
    totalCount: 0,
  };
};

// #endregion

// #region Detail

export interface Idetail
  extends Omit<IqryOrdersReturnCancelReqResult, "resultList"> {
  resultList: IdetailList[];
}

export const useInitDetail = (): Idetail => {
  return {
    [EnumQryOrdersReturnCancelReqResult.page]: FIRST_PAGE,
    [EnumQryOrdersReturnCancelReqResult.pageSize]: 10,
    [EnumQryOrdersReturnCancelReqResult.totalCount]: 0,
    [EnumQryOrdersReturnCancelReqResult.resultList]: [],
  };
};

export interface IdetailList extends IqryOrdersReturnCancelReqDetailResultList {
  selected: boolean | undefined;
  id: number | string;
}
// #endregion

// #region Consts

export const nameMaster = (
  field: EnumQryOrdersReturnCancelReqPara
): FieldPath<RefundTransactionForm> => `master.${field}`;
// #endregion

export interface RefundTransactionForm {
  master: Imaster;
  detail: Idetail;
  transPwd: ItransPwd;
  reportShow: boolean;
}
export interface RefundTransactionState {
  showTable: boolean;
  showDialog: boolean;
  showConfirm: boolean;
  showErrorList: boolean;
  showTransaction: boolean;
  selecedData: { orderNo: string; processStatus: string };
  errorList: IbatchReturnSubmissionResult;
}

export enum EnumTransPwd {
  transactionPassword = "transactionPassword",
}

export interface ItransPwd {
  [EnumTransPwd.transactionPassword]: string;
}

export const useInitTransPwd = () => ({
  [EnumTransPwd.transactionPassword]: "",
});

export enum EnumSubmitType {
  handleSearch = "handleSearch",
  handleTransPwd = "handleTransPwd",
}
