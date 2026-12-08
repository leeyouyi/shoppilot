// #region /Billing/TransactionSettlementInquiry

export enum EnumQuerySettlementBillsInquiry {
  /** 頁碼 */
  page = "page",
  /** 每頁筆數 */
  pageSize = "pageSize",
  /** 付款方式, 0 全部, 1  信用卡 */
  serviceItem = "serviceItem",
  /** 入帳日 起 */
  expectedAppropriateDateStart = "expectedAppropriateDateStart",
  /** 入帳日 迄 */
  expectedAppropriateDateEnd = "expectedAppropriateDateEnd",
}
export interface IQuerySettlementBillsInquiry {
  [EnumQuerySettlementBillsInquiry.page]: number;
  [EnumQuerySettlementBillsInquiry.pageSize]: number;
  /** 付款方式, 0 全部, 1  信用卡 */
  [EnumQuerySettlementBillsInquiry.serviceItem]: string;
  /** 入帳日 起 */
  [EnumQuerySettlementBillsInquiry.expectedAppropriateDateStart]: string;
  /** 入帳日 迄 */
  [EnumQuerySettlementBillsInquiry.expectedAppropriateDateEnd]: string;
}

export enum EnumSettlementBillsInquiryResult {
  page = "page",
  totalPage = "totalPage",
  totalCount = "totalCount",
  resultList = "resultList",
}
export interface ISettlementBillsInquiryResult {
  [EnumSettlementBillsInquiryResult.page]: number;
  [EnumSettlementBillsInquiryResult.totalPage]: number;
  [EnumSettlementBillsInquiryResult.totalCount]: number;
  [EnumSettlementBillsInquiryResult.resultList]: ISettlementBillsInquiryResultList[];
}

export enum EnumSettlementBillsInquiryResultList {
  id = "id",
  /** 預計入帳日 */
  expectedAppropriateDate = "expectedAppropriateDate",
  // /** 商店代號 */
  taxIdNumber = "taxIdNumber",
  /** 商店帳號 */
  merchantAccount = "merchantAccount",
  /** 商店名稱 */
  merchantName = "merchantName",
  /** 付款方式代號 */
  serviceItem = "serviceItem",
  /** 付款方式名稱 */
  serviceItemName = "serviceItemName",
  /** 結算金額 */
  txAmt = "txAmt",
  /** 結算筆數 */
  txAmtCount = "txAmtCount",
  /** 退貨扣款金額 */
  refundTxAmt = "refundTxAmt",
  /** 退貨扣款筆數 */
  refundTxAmtCount = "refundTxAmtCount",
  /** 服務費 */
  transFee = "transFee",
  /** 帳務處理費(入帳匯入商店指定帳戶處理費) */
  processingFee = "processingFee",
  /** 調整金額 */
  shouldCostShouldPay = "shouldCostShouldPay",
  /** 實際入帳 */
  actualPay = "actualPay",
}

export interface ISettlementBillsInquiryResultList {
  [EnumSettlementBillsInquiryResultList.id]: number | string;
  [EnumSettlementBillsInquiryResultList.expectedAppropriateDate]: string;
  [EnumSettlementBillsInquiryResultList.taxIdNumber]: string;
  [EnumSettlementBillsInquiryResultList.merchantAccount]: string;
  [EnumSettlementBillsInquiryResultList.merchantName]: string;
  [EnumSettlementBillsInquiryResultList.serviceItem]: string;
  [EnumSettlementBillsInquiryResultList.serviceItemName]: string;
  [EnumSettlementBillsInquiryResultList.txAmt]: string;
  [EnumSettlementBillsInquiryResultList.txAmtCount]: string;
  [EnumSettlementBillsInquiryResultList.refundTxAmt]: string;
  [EnumSettlementBillsInquiryResultList.refundTxAmtCount]: string;
  [EnumSettlementBillsInquiryResultList.transFee]: string;
  [EnumSettlementBillsInquiryResultList.processingFee]: string;
  [EnumSettlementBillsInquiryResultList.shouldCostShouldPay]: string;
  [EnumSettlementBillsInquiryResultList.actualPay]: string;
}
// #endregion /Billing/TransactionSettlementInquiry

// #region /Billing/TransactionSettlementInquiryDetail
export enum EnumQuerySettlementBillsInquiryDetail {
  page = "page",
  pageSize = "pageSize",
  /** 付款方式 */
  serviceItem = "serviceItem",
  /** 入帳日期 */
  expectedAppropriateDate = "expectedAppropriateDate",
  /** 報表類型 */
  reportType = "reportType",
}

export interface IQuerySettlementBillsInquiryDetail {
  [EnumQuerySettlementBillsInquiryDetail.page]: number;
  [EnumQuerySettlementBillsInquiryDetail.pageSize]: number;
  [EnumQuerySettlementBillsInquiryDetail.serviceItem]: string;
  [EnumQuerySettlementBillsInquiryDetail.expectedAppropriateDate]: string;
  [EnumQuerySettlementBillsInquiryDetail.reportType]?: number;
}

export enum EnumSettlementBillsInquiryDetailResult {
  page = "page",
  totalPage = "totalPage",
  totalCount = "totalCount",
  resultList = "resultList",
}
export interface ISettlementBillsInquiryDetailResult {
  [EnumSettlementBillsInquiryDetailResult.page]: number;
  [EnumSettlementBillsInquiryDetailResult.totalPage]: number;
  [EnumSettlementBillsInquiryDetailResult.totalCount]: number;
  [EnumSettlementBillsInquiryDetailResult.resultList]: ISettlementBillsInquiryDetail[];
}

export enum EnumSettlementBillsInquiryDetail {
  /** 項次 */
  id = "id",
  /** 預計入帳日 */
  expectedAppropriateDate = "expectedAppropriateDate",
  /** 訂單編號 */
  orderNo = "orderNo",
  /** 子訂單編號 */
  orderSubNo = "orderSubNo",
  /** 商店用戶編號 */
  merchantAccount = "merchantAccount",
  /** 商店名稱 */
  merchantName = "merchantName",
  /** 付款方式 */
  serviceItem = "serviceItem",
  /** 付款方式中文 */
  serviceItemName = "serviceItemName",
  /** 訂單退款總金額 */
  refundTxAmt = "refundTxAmt",
  /** 結算金額 */
  txAmt = "txAmt",
  /** 結算日 */
  accountingDate = "accountingDate",
  /** 服務費 */
  transFee = "transFee",
  /** 結算金額 */
  actualPay = "actualPay",
}

export interface ISettlementBillsInquiryDetail {
  [EnumSettlementBillsInquiryDetail.id]: number | string;
  [EnumSettlementBillsInquiryDetail.expectedAppropriateDate]: string;
  [EnumSettlementBillsInquiryDetail.orderNo]: string;
  [EnumSettlementBillsInquiryDetail.orderSubNo]: string;
  [EnumSettlementBillsInquiryDetail.merchantAccount]: string;
  [EnumSettlementBillsInquiryDetail.merchantName]: string;
  [EnumSettlementBillsInquiryDetail.serviceItem]: string;
  [EnumSettlementBillsInquiryDetail.serviceItemName]: string;
  [EnumSettlementBillsInquiryDetail.refundTxAmt]: string;
  [EnumSettlementBillsInquiryDetail.txAmt]: string;
  [EnumSettlementBillsInquiryDetail.accountingDate]: string;
  [EnumSettlementBillsInquiryDetail.transFee]: string;
  [EnumSettlementBillsInquiryDetail.actualPay]: string;
}
// #endregion /Billing/TransactionSettlementInquiryDetail

// #region /Billing/GrantResults
export enum EnumQueryAppropriateResultInquiry {
  /** 頁碼 */
  page = "page",
  /** 每頁筆數 */
  pageSize = "pageSize",
  /** 入帳日 起 */
  expectedAppropriateDateStart = "expectedAppropriateDateStart",
  /** 入帳日 迄 */
  expectedAppropriateDateEnd = "expectedAppropriateDateEnd",
}

export interface IQueryAppropriateResultInquiry {
  [EnumQueryAppropriateResultInquiry.page]: number;
  [EnumQueryAppropriateResultInquiry.pageSize]: number;
  /** 入帳日 起 */
  [EnumQueryAppropriateResultInquiry.expectedAppropriateDateStart]: string;
  /** 入帳日 迄 */
  [EnumQueryAppropriateResultInquiry.expectedAppropriateDateEnd]: string;
}

export enum EnumAppropriateResultInquiryResult {
  page = "page",
  totalPage = "totalPage",
  totalCount = "totalCount",
  resultList = "resultList",
}

export interface IAppropriateResultInquiryResult {
  [EnumAppropriateResultInquiryResult.page]: number;
  [EnumAppropriateResultInquiryResult.totalPage]: number;
  [EnumAppropriateResultInquiryResult.totalCount]: number;
  [EnumAppropriateResultInquiryResult.resultList]: IAppropriateResultInquiryResultList[];
}

export enum EnumAppropriateResultInquiryResultList {
  /** 預計入帳日期 */
  expectedAppropriateDate = "expectedAppropriateDate",
  /** 商店統編  */
  taxIdNumber = "taxIdNumber",
  /** 結算金額 */
  txAmt = "txAmt",
  /** 結算筆數 */
  txAmtCount = "txAmtCount",
  /** 退貨扣款金額 */
  refundTxAmt = "refundTxAmt",
  /** 退貨扣款筆數 */
  refundTxAmtCount = "refundTxAmtCount",
  /** 服務費 */
  transFee = "transFee",
  /** 實際結算金額 */
  actualPay = "actualPay",
  /** 帳務處理費 */
  processingFee = "processingFee",
  /** 實際入帳 */
  appropriatePay = "appropriatePay",
  /** 入帳狀態名稱 */
  billStatusName = "billStatusName",
  /** 入帳狀態 */
  billStatus = "billStatus",
  /** 入帳交易編號 */
  settleOrderNo = "settleOrderNo",
  /** 入帳日期  */
  billStatusDate = "billStatusDate",
  /** 商店帳號 */
  merchantAccount = "merchantAccount",
  /** 商店名稱 */
  merchantName = "merchantName",
  /** 付款方式代號 */
  serviceItem = "serviceItem",
  /** 付款方式名稱 */
  serviceItemName = "serviceItemName",
  /** 調整金額 */
  shouldCostShouldPay = "shouldCostShouldPay",
}

export interface IAppropriateResultInquiryResultList {
  [EnumAppropriateResultInquiryResultList.appropriatePay]: string;
  [EnumAppropriateResultInquiryResultList.settleOrderNo]: string;
  [EnumAppropriateResultInquiryResultList.billStatus]: string;
  [EnumAppropriateResultInquiryResultList.billStatusName]: string;
  [EnumAppropriateResultInquiryResultList.expectedAppropriateDate]: string;
  [EnumAppropriateResultInquiryResultList.taxIdNumber]: string;
  [EnumAppropriateResultInquiryResultList.merchantAccount]: string;
  [EnumAppropriateResultInquiryResultList.merchantName]: string;
  [EnumAppropriateResultInquiryResultList.serviceItem]: string;
  [EnumAppropriateResultInquiryResultList.serviceItemName]: string;
  [EnumAppropriateResultInquiryResultList.txAmt]: string;
  [EnumAppropriateResultInquiryResultList.txAmtCount]: string;
  [EnumAppropriateResultInquiryResultList.refundTxAmt]: string;
  [EnumAppropriateResultInquiryResultList.refundTxAmtCount]: string;
  [EnumAppropriateResultInquiryResultList.transFee]: string;
  [EnumAppropriateResultInquiryResultList.processingFee]: string;
  [EnumAppropriateResultInquiryResultList.shouldCostShouldPay]: string;
  [EnumAppropriateResultInquiryResultList.actualPay]: string;
  [EnumAppropriateResultInquiryResultList.billStatusDate]: string;
}
// #endregion /Billing/GrantResults
