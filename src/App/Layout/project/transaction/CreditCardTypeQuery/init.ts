import { subDays } from "date-fns";
import {
  EnumQueryCreditCardTypeOrders,
  IQueryCreditCardTypeOrders,
} from "features/api/transactionApi/type";
import { EnumTransStatus } from "hooks/common/useGetEnumOpTrs";
import { initPageObj } from "components/Table/consts";

// #region Imaster
export interface Imaster
  extends Omit<
    IQueryCreditCardTypeOrders,
    | EnumQueryCreditCardTypeOrders.tradingDateStart
    | EnumQueryCreditCardTypeOrders.tradingDateEnd
    | EnumQueryCreditCardTypeOrders.tradeHistoryDateStart
    | EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd
  > {
  [EnumQueryCreditCardTypeOrders.tradingDateStart]: Date | null;
  [EnumQueryCreditCardTypeOrders.tradingDateEnd]: Date | null;
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateStart]: Date | null;
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd]: Date | null;
}

export const useInitMaster = (): Imaster => ({
  [EnumQueryCreditCardTypeOrders.orderNo]: "",
  [EnumQueryCreditCardTypeOrders.tradingDateStart]: subDays(new Date(), 29),
  [EnumQueryCreditCardTypeOrders.tradingDateEnd]: new Date(),
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateStart]: null,
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd]: null,
  [EnumQueryCreditCardTypeOrders.merchantOrderNo]: "",
  [EnumQueryCreditCardTypeOrders.orderStatus]: EnumTransStatus.全部,
  [EnumQueryCreditCardTypeOrders.serviceItem]: "0",
  [EnumQueryCreditCardTypeOrders.bankOrderNo]: "",
  [EnumQueryCreditCardTypeOrders.binCode]: "",
  [EnumQueryCreditCardTypeOrders.lastFourCardNo]: "",
  [EnumQueryCreditCardTypeOrders.salesChannel]: "All",
  ...initPageObj,
  [EnumQueryCreditCardTypeOrders.pageSize]: 10,
  [EnumQueryCreditCardTypeOrders.authCode]: "",
});
// #endregion Imaster
// #region IdetailList
export enum EnumDetailList {
  /** 訂單編號 */
  orderNo = "orderNo",
  /** 下單時間 */
  tradeTime = "tradeTime",
  /** 原訂單金額 */
  amount = "amount",
  /** (已退貨/可退貨)金額 */
  returnedAmount = "returnedAmount",
  /** 商店訂單編號 */
  merchantOrderNo = "merchantOrderNo",
  /** 備註 */
  remark = "remark",
  /** 處理狀態 */
  processStatus = "processStatus",

  /** TODO:支付方式 */
  paymentType = "paymentType",
}
export interface IdetailList {
  id: string | number;
  selected: boolean;
  [EnumDetailList.orderNo]: string;
  [EnumDetailList.tradeTime]: string;
  [EnumDetailList.amount]: string;
  [EnumDetailList.returnedAmount]: string;
  [EnumDetailList.merchantOrderNo]: string;
  [EnumDetailList.remark]: string;
  [EnumDetailList.processStatus]: string;
  [EnumDetailList.paymentType]: string;
}
// #endregion IdetailList

// #region Idetail
export enum EnumDetail {
  /** 目前頁數 */
  page = "page",
  pageSize = "pageSize",
  totalCount = "totalCount",
  resultList = "resultList",
}
export interface Idetail {
  [EnumDetail.page]: number;
  [EnumDetail.pageSize]: number;
  [EnumDetail.totalCount]: number;
  [EnumDetail.resultList]: IdetailList[];
}
// #endregion Idetail
