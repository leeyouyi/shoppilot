import { PageProps } from "components/Pagination/type";
import { EnumTransStatus } from "hooks/common/useGetEnumOpTrs";

// #region Transaction/GetOrderList
export enum EnumGetOrderMaster {
  /** 訂單起日 */
  tradingDateStart = "tradingDateStart",
  /** 訂單訖日 */
  tradingDateEnd = "tradingDateEnd",
  /** 繳費日期起 */
  payDateStart = "payDateStart",
  /** 繳費日期迄 */
  payDateEnd = "payDateEnd",
  /** 付款方式 */
  serviceItem = "serviceItem",
  /** 訂單編號 */
  orderNo = "orderNo",
  /** 商店訂單編號 */
  merchantOrderNo = "merchantOrderNo",
  /** 訂單狀態 */
  orderStatus = "orderStatus",
  /** 目前頁數 */
  page = "page",
  /** 每頁筆數 */
  pageSize = "pageSize",
  /** 總筆數 */
  totalCount = "totalCount",
  /** 物流單號 */
  authCode = "authCode",
}

/** request Transaction/GetOrderList */
export interface IgetOrderMaster extends PageProps {
  [EnumGetOrderMaster.tradingDateStart]: string;
  [EnumGetOrderMaster.tradingDateEnd]: string;
  [EnumGetOrderMaster.payDateStart]: string;
  [EnumGetOrderMaster.payDateEnd]: string;
  [EnumGetOrderMaster.serviceItem]: string;
  [EnumGetOrderMaster.orderNo]: string;
  [EnumGetOrderMaster.merchantOrderNo]: string;
  [EnumGetOrderMaster.orderStatus]: string;
  [EnumGetOrderMaster.authCode]: string;
}

export enum EnumQueryCreditCardTypeOrders {
  /** 訂單起日 */
  tradingDateStart = "tradingDateStart",
  /** 訂單訖日 */
  tradingDateEnd = "tradingDateEnd",
  /** 異動日期起日 */
  tradeHistoryDateStart = "tradeHistoryDateStart",
  /** 異動日期迄日 */
  tradeHistoryDateEnd = "tradeHistoryDateEnd",
  /** 付款方式 */
  serviceItem = "serviceItem",
  /** 訂單編號 */
  orderNo = "orderNo",
  /** 商店訂單編號 */
  merchantOrderNo = "merchantOrderNo",
  /** 訂單狀態 */
  orderStatus = "orderStatus",
  /** 目前頁數 */
  page = "page",
  /** 每頁筆數 */
  pageSize = "pageSize",
  /** 總筆數 */
  totalCount = "totalCount",
  /** 物流單號 */
  authCode = "authCode",
  /** 備註編號 */
  bankOrderNo = "bankOrderNo",
  /** 卡號前六碼 */
  binCode = "binCode",
  /** 卡號後四碼 */
  lastFourCardNo = "lastFourCardNo",
  /** 銷售通路 */
  salesChannel = "salesChannel",
}

// 訂單查詢
export interface IQueryCreditCardTypeOrders extends PageProps {
  [EnumQueryCreditCardTypeOrders.tradingDateStart]: string;
  [EnumQueryCreditCardTypeOrders.tradingDateEnd]: string;
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateStart]: string;
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd]: string;
  [EnumQueryCreditCardTypeOrders.serviceItem]: string;
  [EnumQueryCreditCardTypeOrders.orderNo]: string;
  [EnumQueryCreditCardTypeOrders.merchantOrderNo]: string;
  [EnumQueryCreditCardTypeOrders.orderStatus]: string;
  [EnumQueryCreditCardTypeOrders.authCode]: string;
  [EnumQueryCreditCardTypeOrders.bankOrderNo]: string;
  [EnumQueryCreditCardTypeOrders.binCode]: string;
  [EnumQueryCreditCardTypeOrders.lastFourCardNo]: string;
  [EnumQueryCreditCardTypeOrders.salesChannel]: string;
}

export enum EnumQueryNotCreditCardTypeOrders {
  /** 訂單起日 */
  tradingDateStart = "tradingDateStart",
  /** 訂單訖日 */
  tradingDateEnd = "tradingDateEnd",
  /** 異動日期起日 */
  tradeHistoryDateStart = "tradeHistoryDateStart",
  /** 異動日期迄日 */
  tradeHistoryDateEnd = "tradeHistoryDateEnd",
  /** 繳費日期起 */
  payDateStart = "payDateStart",
  /** 繳費日期迄 */
  payDateEnd = "payDateEnd",
  /** 付款方式 */
  serviceItem = "serviceItem",
  /** 訂單編號 */
  orderNo = "orderNo",
  /** 商店訂單編號 */
  merchantOrderNo = "merchantOrderNo",
  /** 訂單狀態 */
  orderStatus = "orderStatus",
  /** 目前頁數 */
  page = "page",
  /** 每頁筆數 */
  pageSize = "pageSize",
  /** 總筆數 */
  totalCount = "totalCount",
  /** 備註編號 */
  bankOrderNo = "bankOrderNo",
  /** 銷售通路 */
  salesChannel = "salesChannel",
}
// 訂單查詢
export interface IQueryNotCreditCardTypeOrders extends PageProps {
  [EnumQueryNotCreditCardTypeOrders.tradingDateStart]: string;
  [EnumQueryNotCreditCardTypeOrders.tradingDateEnd]: string;
  [EnumQueryNotCreditCardTypeOrders.tradeHistoryDateStart]: string;
  [EnumQueryNotCreditCardTypeOrders.tradeHistoryDateEnd]: string;
  [EnumQueryNotCreditCardTypeOrders.payDateStart]: string;
  [EnumQueryNotCreditCardTypeOrders.payDateEnd]: string;
  [EnumQueryNotCreditCardTypeOrders.serviceItem]: string;
  [EnumQueryNotCreditCardTypeOrders.orderNo]: string;
  [EnumQueryNotCreditCardTypeOrders.merchantOrderNo]: string;
  [EnumQueryNotCreditCardTypeOrders.orderStatus]: string;
  [EnumQueryNotCreditCardTypeOrders.bankOrderNo]: string;
  [EnumQueryNotCreditCardTypeOrders.salesChannel]: string;
}

export interface IgetOrderMasterDownload {
  [EnumGetOrderMaster.tradingDateStart]: string;
  [EnumGetOrderMaster.tradingDateEnd]: string;
  [EnumGetOrderMaster.payDateStart]: string;
  [EnumGetOrderMaster.payDateEnd]: string;
  [EnumGetOrderMaster.serviceItem]: string;
  [EnumGetOrderMaster.orderNo]: string;
  [EnumGetOrderMaster.merchantOrderNo]: string;
  [EnumGetOrderMaster.orderStatus]: string;
  reportType?: number;
}

export interface IQueryCreditCardTypeOrdersDownload {
  [EnumQueryCreditCardTypeOrders.tradingDateStart]: string;
  [EnumQueryCreditCardTypeOrders.tradingDateEnd]: string;
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateStart]: string;
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd]: string;
  [EnumQueryCreditCardTypeOrders.serviceItem]: string;
  [EnumQueryCreditCardTypeOrders.orderNo]: string;
  [EnumQueryCreditCardTypeOrders.merchantOrderNo]: string;
  [EnumQueryCreditCardTypeOrders.orderStatus]: string;
  [EnumQueryCreditCardTypeOrders.bankOrderNo]: string;
  [EnumQueryCreditCardTypeOrders.binCode]: string;
  [EnumQueryCreditCardTypeOrders.lastFourCardNo]: string;
  [EnumQueryCreditCardTypeOrders.salesChannel]: string;
  reportType?: number;
  isCreditCardType: boolean;
}

export interface IQueryNotCreditCardTypeOrdersDownload {
  [EnumQueryNotCreditCardTypeOrders.tradingDateStart]: string;
  [EnumQueryNotCreditCardTypeOrders.tradingDateEnd]: string;
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateStart]: string;
  [EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd]: string;
  [EnumQueryNotCreditCardTypeOrders.payDateStart]: string;
  [EnumQueryNotCreditCardTypeOrders.payDateEnd]: string;
  [EnumQueryNotCreditCardTypeOrders.serviceItem]: string;
  [EnumQueryNotCreditCardTypeOrders.orderNo]: string;
  [EnumQueryNotCreditCardTypeOrders.merchantOrderNo]: string;
  [EnumQueryNotCreditCardTypeOrders.orderStatus]: string;
  [EnumQueryNotCreditCardTypeOrders.bankOrderNo]: string;
  [EnumQueryNotCreditCardTypeOrders.salesChannel]: string;
  reportType?: number;
  isCreditCardType: boolean;
}

export enum EnumGetOrderList {
  id = "id",
  /** 訂單編號 */
  orderNo = "orderNo",
  /** 訂單描述 */
  ordersDesc = "ordersDesc",
  /** 付款方式 */
  serviceItem = "serviceItem",
  /** 付款方式 - 中文 */
  serviceItemName = "serviceItemName",
  /** 商店訂單編號 */
  merchantOrderNo = "merchantOrderNo",
  /** 訂單金額 */
  amount = "amount",
  /** 下單時間 */
  orderCreateDate = "orderCreateDate",
  /** 商店名稱 */
  merchantName = "merchantName",
  /** 繳款狀態 */
  status = "status",
  /** 繳款狀態 - 中文 */
  statusName = "statusName",
  /** 退款金額 */
  refundAmount = "refundAmount",
  /** 銷售通路 */
  salesChannel = "salesChannel",
}
/** reponse Transaction/GetOrderList */
export interface IgetOrderList {
  [EnumGetOrderList.id]: string;
  [EnumGetOrderList.orderNo]: string;
  [EnumGetOrderList.ordersDesc]: string;
  [EnumGetOrderList.serviceItem]: string;
  [EnumGetOrderList.serviceItemName]: string;
  [EnumGetOrderList.merchantOrderNo]: string;
  [EnumGetOrderList.amount]: string;
  [EnumGetOrderList.orderCreateDate]: string;
  [EnumGetOrderList.merchantName]: string;
  [EnumGetOrderList.status]: string;
  [EnumGetOrderList.statusName]: string;
  [EnumGetOrderList.refundAmount]: string;
  [EnumGetOrderList.salesChannel]: string;
}

export const useInitGetOrderList = (): IgetOrderList => ({
  [EnumGetOrderList.id]: "",
  [EnumGetOrderList.orderNo]: "",
  [EnumGetOrderList.ordersDesc]: "",
  [EnumGetOrderList.serviceItem]: "",
  [EnumGetOrderList.serviceItemName]: "",
  [EnumGetOrderList.merchantOrderNo]: "",
  [EnumGetOrderList.amount]: "",
  [EnumGetOrderList.orderCreateDate]: "",
  [EnumGetOrderList.merchantName]: "",
  [EnumGetOrderList.status]: "",
  [EnumGetOrderList.statusName]: "",
  [EnumGetOrderList.refundAmount]: "",
  [EnumGetOrderList.salesChannel]: "",
});

export enum EnumGetOrderDetails {
  id = "id",
  /** 訂單編號 */
  orderNo = "orderNo",
  /** 付款方式 */
  paymentType = "paymentType",
  /** 訂單日期 */
  createDate = "createDate",
  /** 訂單金額 */
  amount = "amount",
  /** 業者統編 */
  taxIdNumber = "taxIdNumber",
  /** 商店訂單編號 */
  merchantOrderNo = "merchantOrderNo",
  /** 物流單號 */
  authCode = "authCode",
  /** 交易代碼 */
  responseCode = "responseCode",
  /** 交易回覆碼 */
  responseCodeDesc = "responseCodeDesc",
  /** 退貨日期 */
  refundDate = "refundDate",
  /** 顧客姓名 */
  consumerName = "consumerName",
  /** 顧客 Email */
  consumerEmail = "consumerEmail",
  /** 備註1 */
  memo1 = "memo1",
  /** 備註2 */
  memo2 = "memo2",
  /** 商店代號 */
  memberId = "memberId",
  /** 繳費期限 */
  expiryDate = "expiryDate",
  /** 訂單狀態 */
  statusName = "statusName",
  /** 銀行備註編號 */
  bankOrderNo = "bankOrderNo",
  /** 匯款銀行代碼 */
  remitBankCode = "remitBankCode",
  /** 幣別 */
  currency = "currency",
  /** 銷售通路名稱 */
  transactionType = "transactionType",
  /** 卡前_前6後4碼 */
  cardNumber = "cardNumber",
  /** 結算勾稽日 */
  captureDate = "captureDate",
  /** 實際退款日 */
  actualRefundDate = "actualRefundDate",
  /** 付款類型 */
  foreignCardTx = "foreignCardTx",
  /** 訂購商品 */
  ordersDesc = "ordersDesc",
  /** 客戶端IP	 */
  clientIP = "clientIP",
  /** 繳費日期 */
  payDate = "payDate",
  /** 訂單歷程 */
  orderHistory = "orderHistory",
  /** 貨況 */
  shipStatus = "shipStatus",
  /** 累計退款金額 */
  totalRefundAmount = "totalRefundAmount",
  /** 發票號碼 */
  cloudInvoice = "cloudInvoice",
  /** 超商通路 */
  marketChannelId = "marketChannelId",

  mid = "mid",

  tid = "tid",
}

export interface IorderHistory {
  transactionId: string;
  type: number;
  typeName: string;
  responseStatus: string;
  responseCode: string;
  responseCodeDescription: string;
  refundAmount: number;
  createAt: string;
  actionSuccess: boolean;
}

export interface IgetOrderDetails {
  [EnumGetOrderDetails.id]: string;
  [EnumGetOrderDetails.orderNo]: string;
  [EnumGetOrderDetails.paymentType]: string;
  [EnumGetOrderDetails.createDate]: string;
  [EnumGetOrderDetails.amount]: string;
  [EnumGetOrderDetails.taxIdNumber]: string;
  [EnumGetOrderDetails.merchantOrderNo]: string;
  [EnumGetOrderDetails.currency]: string;
  [EnumGetOrderDetails.foreignCardTx]: string;
  [EnumGetOrderDetails.transactionType]: string;
  [EnumGetOrderDetails.ordersDesc]: string;
  [EnumGetOrderDetails.captureDate]: string;
  [EnumGetOrderDetails.cardNumber]: string;
  [EnumGetOrderDetails.authCode]: string;
  [EnumGetOrderDetails.responseCode]: string;
  [EnumGetOrderDetails.responseCodeDesc]: string;
  [EnumGetOrderDetails.refundDate]: string;
  [EnumGetOrderDetails.actualRefundDate]: string;
  [EnumGetOrderDetails.consumerName]: string;
  [EnumGetOrderDetails.consumerEmail]: string;
  [EnumGetOrderDetails.memo1]: string;
  [EnumGetOrderDetails.memo2]: string;
  [EnumGetOrderDetails.memberId]: string;
  [EnumGetOrderDetails.expiryDate]: string;
  [EnumGetOrderDetails.payDate]: string;
  [EnumGetOrderDetails.statusName]: string;
  [EnumGetOrderDetails.bankOrderNo]: string;
  [EnumGetOrderDetails.remitBankCode]: string;
  [EnumGetOrderDetails.clientIP]: string;
  [EnumGetOrderDetails.orderHistory]: IorderHistory[];
  [EnumGetOrderDetails.shipStatus]: string;
  [EnumGetOrderDetails.totalRefundAmount]: string;
  [EnumGetOrderDetails.cloudInvoice]: string;
  [EnumGetOrderDetails.marketChannelId]: string;
  [EnumGetOrderDetails.mid]: string;
  [EnumGetOrderDetails.tid]: string;
}
export const useInitGetOrderDetails = (): IgetOrderDetails => ({
  [EnumGetOrderDetails.id]: "",
  [EnumGetOrderDetails.orderNo]: "",
  [EnumGetOrderDetails.paymentType]: "",
  [EnumGetOrderDetails.createDate]: "",
  [EnumGetOrderDetails.amount]: "",
  [EnumGetOrderDetails.taxIdNumber]: "",
  [EnumGetOrderDetails.merchantOrderNo]: "",
  [EnumGetOrderDetails.currency]: "",
  [EnumGetOrderDetails.foreignCardTx]: "",
  [EnumGetOrderDetails.transactionType]: "",
  [EnumGetOrderDetails.ordersDesc]: "",
  [EnumGetOrderDetails.captureDate]: "",
  [EnumGetOrderDetails.cardNumber]: "",
  [EnumGetOrderDetails.authCode]: "",
  [EnumGetOrderDetails.responseCode]: "",
  [EnumGetOrderDetails.responseCodeDesc]: "",
  [EnumGetOrderDetails.refundDate]: "",
  [EnumGetOrderDetails.actualRefundDate]: "",
  [EnumGetOrderDetails.consumerName]: "",
  [EnumGetOrderDetails.consumerEmail]: "",
  [EnumGetOrderDetails.memo1]: "",
  [EnumGetOrderDetails.memo2]: "",
  [EnumGetOrderDetails.memberId]: "",
  [EnumGetOrderDetails.expiryDate]: "",
  [EnumGetOrderDetails.payDate]: "",
  [EnumGetOrderDetails.statusName]: "",
  [EnumGetOrderDetails.bankOrderNo]: "",
  [EnumGetOrderDetails.remitBankCode]: "",
  [EnumGetOrderDetails.clientIP]: "",
  [EnumGetOrderDetails.orderHistory]: [],
  [EnumGetOrderDetails.shipStatus]: "",
  [EnumGetOrderDetails.totalRefundAmount]: "",
  [EnumGetOrderDetails.cloudInvoice]: "",
  [EnumGetOrderDetails.marketChannelId]: "",
  [EnumGetOrderDetails.mid]: "",
  [EnumGetOrderDetails.tid]: "",
});
// #endregion GetOrderList

// #region batchReturnSubmission
export interface IbatchReturnSubmissionPara {
  /** 訂單編號List */
  orderList: IbatchReturnSubmissionParaList[];
  /** 操作密碼 */
  transPwd: string;
}
export interface IbatchReturnSubmissionParaList {
  /** 訂單編號 */
  orderNo: string;
  /** 退貨金額 */
  refundAmt: string;
  /**  原訂單金額(J04 退貨交易查詢結果的amoount) */
  amount: string;
  /** TODO:API還沒加上去 */
  returnDescription?: string;
}
export interface IbatchReturnSubmissionResult {
  resultList: {
    orderNo: string;
    returnMessage: string;
    responseCode: string;
    responseStatus: string;
  }[];
  warningMessage: string;
}
// #endregion batchReturnSubmission

// #region QryOrdersReturnCancelReq
export enum EnumQryOrdersReturnCancelReqPara {
  /** 訂單編號 */
  orderNo = "orderNo",
  /** 訂單起始日期 */
  tradingDateStart = "tradingDateStart",
  /** 訂單結束日期 */
  tradingDateEnd = "tradingDateEnd",
  /** 異動日期起日 */
  tradeHistoryDateStart = "tradeHistoryDateStart",
  /** 異動日期迄日 */
  tradeHistoryDateEnd = "tradeHistoryDateEnd",
  /** 訂單狀態，0:全部, 2:退貨(取消)失敗, 3:退貨處理中, 4:退貨(取消)完成, 5:尚未退貨 */
  status = "status",
  /** 統一編號 */
  taxIdNumber = "taxIdNumber",
  /** 物流單號 */
  authCode = "authCode",
  /** 商店訂單編號 */
  merchantOrderNo = "merchantOrderNo",
  /** 目前頁數 */
  page = "page",
  /** 每頁筆數 */
  pageSize = "pageSize",
}
export interface IqryOrdersReturnCancelReqPara {
  [EnumQryOrdersReturnCancelReqPara.orderNo]: string;
  [EnumQryOrdersReturnCancelReqPara.tradingDateStart]: string;
  [EnumQryOrdersReturnCancelReqPara.tradingDateEnd]: string;
  [EnumQryOrdersReturnCancelReqPara.tradeHistoryDateStart]: string;
  [EnumQryOrdersReturnCancelReqPara.tradeHistoryDateEnd]: string;
  [EnumQryOrdersReturnCancelReqPara.status]: EnumTransStatus;
  [EnumQryOrdersReturnCancelReqPara.taxIdNumber]: string;
  [EnumQryOrdersReturnCancelReqPara.authCode]: string;
  [EnumQryOrdersReturnCancelReqPara.merchantOrderNo]: string;
  [EnumQryOrdersReturnCancelReqPara.page]: number;
  [EnumQryOrdersReturnCancelReqPara.pageSize]: number;
}

export interface IdownloadReturnListMaster {
  tradingDateStart: string;
  tradingDateEnd: string;
  tradeHistoryDateStart: string;
  tradeHistoryDateEnd: string;
  orderNo: string;
  status: string;
  authCode: string;
  merchantOrderNo: string;
  reportType: number;
}

export enum EnumQryOrdersReturnCancelReqResult {
  /** 目前頁數 */
  page = "page",
  pageSize = "pageSize",
  totalCount = "totalCount",
  resultList = "resultList",
}

export enum EnumQryOrdersReturnCancelReqDetailResultList {
  /** 訂單編號 */
  orderNo = "orderNo",
  /** 顧客姓名 */
  customerName = "customerName",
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
  /** 處理狀態 */
  processStatusName = "processStatusName",
  /** 支付方式 */
  paymentType = "paymentType",
  /** 支付方式名稱 */
  paymentTypeName = "paymentTypeName",
}
export interface IqryOrdersReturnCancelReqDetailResultList {
  [EnumQryOrdersReturnCancelReqDetailResultList.orderNo]: string;
  [EnumQryOrdersReturnCancelReqDetailResultList.customerName]: string;
  [EnumQryOrdersReturnCancelReqDetailResultList.tradeTime]: string;
  [EnumQryOrdersReturnCancelReqDetailResultList.amount]: string;
  [EnumQryOrdersReturnCancelReqDetailResultList.returnedAmount]: string;
  [EnumQryOrdersReturnCancelReqDetailResultList.merchantOrderNo]: string;
  [EnumQryOrdersReturnCancelReqDetailResultList.remark]: string;
  [EnumQryOrdersReturnCancelReqDetailResultList.processStatus]:
    | EnumTransStatus
    | string;
  [EnumQryOrdersReturnCancelReqDetailResultList.processStatusName]: string;
  [EnumQryOrdersReturnCancelReqDetailResultList.paymentType]: string;
  [EnumQryOrdersReturnCancelReqDetailResultList.paymentTypeName]: string;
}

export interface IqryOrdersReturnCancelReqResult {
  [EnumQryOrdersReturnCancelReqResult.page]: number;
  [EnumQryOrdersReturnCancelReqResult.pageSize]: number;
  [EnumQryOrdersReturnCancelReqResult.totalCount]: number;
  [EnumQryOrdersReturnCancelReqResult.resultList]: IqryOrdersReturnCancelReqDetailResultList[];
}

// #endregion

export interface IqueryReturnCancelDtl {
  /** 訂單金額 */
  amount: string;
  /** 客戶端IP */
  clientIP: string;
  /** 電子發票 */
  cloudInvoice: string;
  /** 顧客 Email */
  consumerEmail: string;
  /** 顧客姓名 */
  consumerName: string;
  /** 顧客電話  */
  consumerPhone: string;
  /** 下單時間 */
  createDate: string;
  /** 訂購商品 */
  description: string;
  /** 備註1 */
  memo1: string;
  /** 備註2 */
  memo2: string;
  /** 商店訂單編號 */
  merchantOrderNo: string;
  /** 訂單編號 */
  orderNo: string;
  /** 退貨日期 */
  refundDate: string;
  /** 退貨金額 */
  returnAmount: string;
  /** 退貨說明 */
  returnMemo: string;
  /** 付款方式代號 */
  serviceItem: number;
  /** 付款方式名稱 */
  serviceItemName: string;
  /** 明細 退貨金額 輸入框 */
  returnedAmount: string;
  /** 退款原因說明 輸入框 */
  returnDescription: string;
  /** 累計退款金額 */
  totalReturnAmount: string;
  /** 訂單狀態名稱 */
  orderStatusName: string;
}
