import { NodeModel, NodeModelEnum } from "components/Tree/type";
import useGetMenuTree from "hooks/merchant/useGetMenuTree";
import { generateRandomString } from "ui-kit/consts";

// #region IbankingInfo
export enum EnumBankingInfo {
  /** 銀行名稱 - 代碼 */
  bankCode = "bankCode",
  /** 銀行名稱 */
  bankName = "bankName",
  /** 分行名稱 - 代碼 */
  bankBranchCode = "bankBranchCode",
  /** 分行名稱 */
  bankBranchName = "bankBranchName",
  /** 戶名 */
  transferAccountName = "transferAccountName",
  /** 帳戶號碼 */
  transferAccountNo = "transferAccountNo",
  /** 匯款戶統編 */
  taxIdNumber = "taxIdNumber",
  /** 收款帳戶存摺影本 */
  passbookCopy = "passbookCopy",
}

export interface IbankingInfo {
  [EnumBankingInfo.bankCode]: string;
  [EnumBankingInfo.bankName]: string;
  [EnumBankingInfo.bankBranchCode]: string;
  [EnumBankingInfo.bankBranchName]: string;
  [EnumBankingInfo.transferAccountName]: string;
  [EnumBankingInfo.transferAccountNo]: string;
  [EnumBankingInfo.taxIdNumber]: string;
  [EnumBankingInfo.passbookCopy]: File[];
}

export const useInitBankingInfo = (): IbankingInfo => ({
  [EnumBankingInfo.bankCode]: "",
  [EnumBankingInfo.bankName]: "",
  [EnumBankingInfo.bankBranchCode]: "",
  [EnumBankingInfo.bankBranchName]: "",
  [EnumBankingInfo.transferAccountName]: "",
  [EnumBankingInfo.transferAccountNo]: "",
  [EnumBankingInfo.taxIdNumber]: "",
  [EnumBankingInfo.passbookCopy]: [],
});
// #endregion IbankingInfo

// #region IcompanyOwnerInfoResult
export enum EnumCompanyOwnerInfoResult {
  /** 店長姓名 */
  name = "name",
  /** 店長員工編號 */
  idNumber = "idNumber",
  /** 店長手機 */
  telphoneNumber = "telphoneNumber",
  /** 店長email */
  businessEmail = "businessEmail",
  /** 店長到職日 */
  dateOfBirth = "dateOfBirth",
  /** 店長通訊地址 */
  residenceAddress = "residenceAddress",
  /** 名片正面 - 前端用 */
  idUploadFile = "idUploadFile",
  /** 名片正面 */
  idUploadFile1 = "idUploadFile1",
  /** 名片反面 */
  idUploadFile2 = "idUploadFile2",
}

export interface IcompanyOwnerInfoResult {
  [EnumCompanyOwnerInfoResult.name]: string;
  [EnumCompanyOwnerInfoResult.idNumber]: string;
  [EnumCompanyOwnerInfoResult.telphoneNumber]: string;
  [EnumCompanyOwnerInfoResult.businessEmail]: string;
  [EnumCompanyOwnerInfoResult.dateOfBirth]: string;
  [EnumCompanyOwnerInfoResult.residenceAddress]: string;
  [EnumCompanyOwnerInfoResult.idUploadFile]: File[];
  [EnumCompanyOwnerInfoResult.idUploadFile1]: File | null;
  [EnumCompanyOwnerInfoResult.idUploadFile2]: File | null;
}

export const useInitCompanyOwnerInfoResult = (): IcompanyOwnerInfoResult => {
  return {
    [EnumCompanyOwnerInfoResult.name]: "",
    [EnumCompanyOwnerInfoResult.idNumber]: "",
    [EnumCompanyOwnerInfoResult.telphoneNumber]: "",
    [EnumCompanyOwnerInfoResult.businessEmail]: "",
    [EnumCompanyOwnerInfoResult.dateOfBirth]: "",
    [EnumCompanyOwnerInfoResult.residenceAddress]: "",
    [EnumCompanyOwnerInfoResult.idUploadFile]: [],
    [EnumCompanyOwnerInfoResult.idUploadFile1]: null,
    [EnumCompanyOwnerInfoResult.idUploadFile2]: null,
  };
};
// #endregion IcompanyOwnerInfoResult

// #region IcompanyInfo
export enum EnumCompanyInfoResult {
  /** 商店代號 */
  memberId = "memberId",
  /** 品牌名稱 */
  merchantName = "merchantName",
  /** 公司名稱 */
  marketingName = "marketingName",
  /** 公司英文名稱 */
  merchantEnglishName = "merchantEnglishName",
  /** 統一編號 */
  taxIdNumber = "taxIdNumber",
  /** 電話號碼 */
  companyPhoneNumber = "companyPhoneNumber",
  /** 電子郵件 */
  customerServieEmailAddress = "customerServieEmailAddress",
  /** 電子郵件信箱 */
  emailAddressForReceipt = "emailAddressForReceipt",
  /** 公司登記地址 */
  companyRegisterAddress = "companyRegisterAddress",
  /** 營業地址 */
  companyBusinessAddress = "companyBusinessAddress",
  /** 公司類型 */
  公司類型 = "公司類型",
  /** 店鋪類型 */
  industryTypeName = "industryTypeName",
  /** 官網 */
  webAddress = "webAddress",
  /** 主要商品類別 - 代碼 */
  businessType = "businessType",
  /** 主要商品類別 */
  industryTypeDetailsName = "industryTypeDetailsName",
  /** 商品子類別 - 代碼  */
  businessSubType = "businessSubType",
  /** 商品子類別 */
  businessSubTypeName = "businessSubTypeName",

  /** 公司登記文件檔 - 前端用 */
  registerUploadFile = "registerUploadFile",
  /** 公司登記文件檔1 */
  registerUploadFile1 = "registerUploadFile1",
  /** 公司登記文件檔2 */
  registerUploadFile2 = "registerUploadFile2",
  /** 公司登記文件檔3 */
  registerUploadFile3 = "registerUploadFile3",
  /** 公司登記文件檔4 */
  registerUploadFile4 = "registerUploadFile4",
  /** 商店形象照片檔 - 前端用 */
  logoUploadFile = "logoUploadFile",
  /** 商店形象照片檔1 */
  logoUploadFile1 = "logoUploadFile1",
  /** 商店形象照片檔2 */
  logoUploadFile2 = "logoUploadFile2",
}

export interface IcompanyInfoResult {
  [EnumCompanyInfoResult.memberId]: string;
  [EnumCompanyInfoResult.merchantName]: string;
  [EnumCompanyInfoResult.merchantEnglishName]: string;
  [EnumCompanyInfoResult.marketingName]: string;
  [EnumCompanyInfoResult.customerServieEmailAddress]: string;
  [EnumCompanyInfoResult.companyPhoneNumber]: string;
  [EnumCompanyInfoResult.industryTypeName]: string;
  [EnumCompanyInfoResult.webAddress]: string;
  [EnumCompanyInfoResult.businessType]: string;
  [EnumCompanyInfoResult.industryTypeDetailsName]: string;
  [EnumCompanyInfoResult.businessSubType]: string;
  [EnumCompanyInfoResult.businessSubTypeName]: string;
  [EnumCompanyInfoResult.taxIdNumber]: string;
  [EnumCompanyInfoResult.companyBusinessAddress]: string;
  [EnumCompanyInfoResult.companyRegisterAddress]: string;
  [EnumCompanyInfoResult.公司類型]: string;
  [EnumCompanyInfoResult.emailAddressForReceipt]: string;
  [EnumCompanyInfoResult.registerUploadFile]: File[];
  [EnumCompanyInfoResult.registerUploadFile1]: File | null;
  [EnumCompanyInfoResult.registerUploadFile2]: File | null;
  [EnumCompanyInfoResult.registerUploadFile3]: File | null;
  [EnumCompanyInfoResult.registerUploadFile4]: File | null;
  [EnumCompanyInfoResult.logoUploadFile]: File[];
  [EnumCompanyInfoResult.logoUploadFile1]: File | null;
  [EnumCompanyInfoResult.logoUploadFile2]: File | null;
}

export const useInitCompanyInfoResult = (): IcompanyInfoResult => {
  return {
    [EnumCompanyInfoResult.memberId]: "",
    [EnumCompanyInfoResult.merchantName]: "",
    [EnumCompanyInfoResult.merchantEnglishName]: "",
    [EnumCompanyInfoResult.marketingName]: "",
    [EnumCompanyInfoResult.customerServieEmailAddress]: "",
    [EnumCompanyInfoResult.companyPhoneNumber]: "",
    [EnumCompanyInfoResult.industryTypeName]: "",
    [EnumCompanyInfoResult.webAddress]: "",
    [EnumCompanyInfoResult.businessType]: "",
    [EnumCompanyInfoResult.industryTypeDetailsName]: "",
    [EnumCompanyInfoResult.businessSubType]: "",
    [EnumCompanyInfoResult.businessSubTypeName]: "",
    [EnumCompanyInfoResult.taxIdNumber]: "",
    [EnumCompanyInfoResult.companyBusinessAddress]: "",
    [EnumCompanyInfoResult.companyRegisterAddress]: "",
    [EnumCompanyInfoResult.公司類型]: "",
    [EnumCompanyInfoResult.emailAddressForReceipt]: "",
    [EnumCompanyInfoResult.registerUploadFile]: [],
    [EnumCompanyInfoResult.registerUploadFile1]: null,
    [EnumCompanyInfoResult.registerUploadFile2]: null,
    [EnumCompanyInfoResult.registerUploadFile3]: null,
    [EnumCompanyInfoResult.registerUploadFile4]: null,
    [EnumCompanyInfoResult.logoUploadFile]: [],
    [EnumCompanyInfoResult.logoUploadFile1]: null,
    [EnumCompanyInfoResult.logoUploadFile2]: null,
  };
};
// #endregion IcompanyInfo

export interface IresquestMerchantData {
  taxIdNumber: string;
  memberId: string;
}

export enum EnumServiceDataMaster {
  /** 合約內容 */
  contractInfo = "contractInfo",
  /** 所有付款方式 */
  merchantServiceList = "merchantServiceList",
}

export enum EnumConteactInfo {
  /** 商店帳號 */
  merchantAccount = "merchantAccount",
  /** 商店代號 */
  memberId = "memberId",
  /** 合約編號 */
  contractNo = "contractNo",
  /** 商店名稱 */
  merchantName = "merchantName",
  /** 統一編號 */
  taxIdNumber = "taxIdNumber",
  /** 簡易付款方式 */
  simpleMerchantServiceList = "simpleMerchantServiceList",
}
export interface IcontractInfo {
  [EnumConteactInfo.merchantAccount]: string;
  [EnumConteactInfo.memberId]: string;
  [EnumConteactInfo.contractNo]: string;
  [EnumConteactInfo.merchantName]: string;
  [EnumConteactInfo.taxIdNumber]: string;
  [EnumConteactInfo.simpleMerchantServiceList]: IsimmpMerchantServiceList[];
}

export enum EsimpleMerchantServiceList {
  /** 流水號 */
  id = "id",
  merchantServiceId = "merchantServiceId",
  serviceItem = "serviceItem",
  serviceItemName = "serviceItemName",
  openingDate = "openingDate",
  contractExpirationDate = "contractExpirationDate",
  grantType = "grantType",
  grantTypeName = "grantTypeName",
  grantCycle = "grantCycle",
}

export interface IsimmpMerchantServiceList {
  [EsimpleMerchantServiceList.id]: string;
  [EsimpleMerchantServiceList.merchantServiceId]: string;
  [EsimpleMerchantServiceList.serviceItem]: string;
  [EsimpleMerchantServiceList.serviceItemName]: string;
  [EsimpleMerchantServiceList.openingDate]: string;
  [EsimpleMerchantServiceList.contractExpirationDate]: string;
  [EsimpleMerchantServiceList.grantType]: string;
  [EsimpleMerchantServiceList.grantTypeName]: string;
  // [EsimpleMerchantServiceList.grantCycle]: string;
}

export interface IserviceDataMaster {
  [EnumServiceDataMaster.contractInfo]: IcontractInfo;
  [EnumServiceDataMaster.merchantServiceList]: IserviceDataDetail[];
}

export enum EnumServiceDataDetail {
  /** 流水號 */
  id = "id",
  /** MerchantService的流水號 */
  merchantServiceId = "merchantServiceId",
  /** 商店帳號 */
  merchantAccount = "merchantAccount",
  /** 商店代號 */
  memberId = "memberId",
  /** 服務代號  */
  merchantCode = "merchantCode",
  /** 服務項目 */
  serviceItem = "serviceItem",
  /** 服務項目-付款方式(中文) */
  serviceItemName = "serviceItemName",
  /** 服務狀態。服務正常 = 1 暫停服務 = 0 */
  serviceStatus = "serviceStatus",
  /** 服務狀態中文 */
  serviceStatusName = "serviceStatusName",
  /** 計費方式 = 註記這筆計費以%或是元 */
  billingType = "billingType",
  /** 平台服務費 = 單筆交易計算 */
  transactionCharge = "transactionCharge",
  /** 服務費(%)(信用卡交易) */
  creditCardRate = "creditCardRate",
  /** 單筆交易上限  限制交易 */
  restrictTransaction = "restrictTransaction",
  /**  單筆交易上限  金額 */
  restrictUpperLimit = "restrictUpperLimit",
  /** 發送簡訊 */
  isMessage = "isMessage",
  /** 簡訊費 */
  messageCosts = "messageCosts",
  /** 此項服務是否註銷 */
  isDelete = "isDelete",
  /** 入帳方式類型。1:日撥(交易日+ n天) 2:逢 n 號入帳 3:週撥(次週五) 4:月撥(次月8號) */
  grantType = "grantType",
  /** 入帳週期 */
  grantCycle = "grantCycle",
  /** 是否以營業日計算入帳時間。預設true */
  isBusniessday = "isBusniessday",
  /** 入帳帳務處理費 */
  grantFees = "grantFees",
  /** 專案成本代號 */
  projectCode = "projectCode",
  /** ACH/eACH代收付交易類型。1：代付; 2：代收 */
  txType = "txType",
  /** 備註 */
  memo = "memo",
  /** acquiringBankInfo */
  feeList = "feeList",

  /** 條碼類型 */
  collectionCodeName = "collectionCodeName",

  /** 交易回傳確認網址 */
  checkUrl = "checkUrl",
}
export enum EnumfeeList {
  id = "id",
  /** 計費方式 = 註記這筆計費以%或是元 */
  billingType = "billingType",
  /** 代收代付代碼(目前用於超商繳費的Barcode) */
  collectionCode = "collectionCode",
  /**  代收代付名稱 */
  collectionCodeName = "collectionCodeName",
  /** 服務費(%)(信用卡交易) */
  creditCardRate = "creditCardRate",
  /** merchantServiceFeesId */
  merchantServiceFeesId = "merchantServiceFeesId",
  /** 調整金額 */
  shouldCost = "shouldCost",
  /** 平台服務費 = 單筆交易計算 */
  transactionCharge = "transactionCharge",
  /**  是否啟用 */
  isEnable = "isEnable",
  /** 備註 */
  memo = "memo",
}
export interface IfeeList {
  [EnumfeeList.id]: string;
  [EnumfeeList.billingType]: string;
  [EnumfeeList.collectionCode]: string;
  [EnumfeeList.collectionCodeName]: string;
  [EnumfeeList.creditCardRate]: string;
  [EnumfeeList.merchantServiceFeesId]: string;
  [EnumfeeList.shouldCost]: string;
  [EnumfeeList.transactionCharge]: string;
  [EnumfeeList.isEnable]: boolean;
  [EnumfeeList.memo]: string;
}
export interface IserviceDataDetail {
  [EnumServiceDataDetail.id]: string;
  [EnumServiceDataDetail.merchantServiceId]: string;
  [EnumServiceDataDetail.merchantCode]: string;
  [EnumServiceDataDetail.memberId]: string;
  [EnumServiceDataDetail.merchantAccount]: string;
  [EnumServiceDataDetail.serviceItem]: string;
  [EnumServiceDataDetail.serviceStatus]: string;
  [EnumServiceDataDetail.serviceItemName]: string;
  [EnumServiceDataDetail.serviceStatusName]: string;
  [EnumServiceDataDetail.restrictTransaction]: boolean;
  [EnumServiceDataDetail.restrictUpperLimit]: string;
  [EnumServiceDataDetail.isMessage]: string;
  [EnumServiceDataDetail.billingType]: string;
  [EnumServiceDataDetail.creditCardRate]: string;
  [EnumServiceDataDetail.transactionCharge]: string;
  [EnumServiceDataDetail.isDelete]: boolean;
  [EnumServiceDataDetail.grantType]: string;
  [EnumServiceDataDetail.grantCycle]: string | number;
  [EnumServiceDataDetail.messageCosts]: string;
  [EnumServiceDataDetail.isBusniessday]: boolean;
  [EnumServiceDataDetail.grantFees]: string;
  [EnumServiceDataDetail.projectCode]: string;
  [EnumServiceDataDetail.txType]: string;
  [EnumServiceDataDetail.memo]: string;
  [EnumServiceDataDetail.collectionCodeName]: string;
  [EnumServiceDataDetail.checkUrl]: string;
  [EnumServiceDataDetail.feeList]: IfeeList[];
}

// #region 功能選單
export enum EmenuTree {
  /** UI用的Icon name */
  iconName = "iconName",
  /** 前端用的功能選單的路徑 */
  functionPath = "functionPath",
  /** 排序 */
  menuOrder = "menuOrder",
  functionId = "functionId",
  /** 功能選單的文字 */
  functionName = "functionName",
  /** 刪除註記 */
  isDeleted = "isDeleted",
  /** 勾選 */
  isSelected = "isSelected",
  /** 子層功能選單屬性 */
  subFunctionProperty = "subFunctionProperty",
}
export interface ImenuTree {
  [EmenuTree.iconName]: string;
  [EmenuTree.functionPath]: string;
  [EmenuTree.menuOrder]: string;
  [EmenuTree.functionId]: string;
  [EmenuTree.functionName]: string;
  [EmenuTree.isDeleted]: boolean;
  [EmenuTree.isSelected]: boolean;
  [EmenuTree.subFunctionProperty]: IsbMernTree[];
}

export enum EnumSbMenuTree {
  /** 子層功能選單的文字 */
  subFunctionName = "subFunctionName",
  /** 子層功能選單的路徑 */
  subFunctionPath = "subFunctionPath",
}
export interface IsbMernTree {
  [EnumSbMenuTree.subFunctionName]: string;
  [EnumSbMenuTree.subFunctionPath]: string;
}

export const useInitMenuTree = (): NodeModel<ImenuTree> => ({
  [NodeModelEnum.id]: generateRandomString(8),
  [NodeModelEnum.parent]: "root",
  [NodeModelEnum.text]: "",
  [NodeModelEnum.droppable]: false,
  [NodeModelEnum.data]: {
    [EmenuTree.iconName]: "",
    [EmenuTree.functionPath]: "",
    [EmenuTree.menuOrder]: "1",
    [EmenuTree.functionId]: "0",
    [EmenuTree.functionName]: "",
    [EmenuTree.isDeleted]: false,
    [EmenuTree.isSelected]: false,
    [EmenuTree.subFunctionProperty]: [],
  },
});
// #endregion 功能選單

// #region 帳戶使用者登入權限清單
export enum EnumUserMenu {
  id = "id",
  /** 暱稱 */
  userNickName = "userNickName",
  /** 使用者代號 */
  userCode = "userCode",
}
export interface IuserMenu {
  [EnumUserMenu.id]: string;
  [EnumUserMenu.userNickName]: string;
  [EnumUserMenu.userCode]: string;
}
export const useInitUserMenu = (): IuserMenu => ({
  [EnumUserMenu.id]: "",
  [EnumUserMenu.userNickName]: "",
  [EnumUserMenu.userCode]: "",
});
// #endregion 帳戶使用者登入權限清單

// #region 查詢權限清單明細
export enum EnumUserMenuDetail {
  /** 暱稱 */
  userNickName = "userNickName",
  /** 使用者代號 */
  userCode = "userCode",
  /** 權限明細 */
  menuResult = "menuResult",
}
export interface IuserMenuDetail {
  [EnumUserMenuDetail.userNickName]: string;
  [EnumUserMenuDetail.userCode]: string;
  [EnumUserMenuDetail.menuResult]: NodeModel<ImenuTree>[];
}
export const useInitUserMenuDetail = (): IuserMenuDetail => ({
  [EnumUserMenuDetail.userNickName]: "",
  [EnumUserMenuDetail.userCode]: "",
  [EnumUserMenuDetail.menuResult]: useGetMenuTree(),
});
// #endregion 查詢權限清單明細

/** QECode與Url */
export enum EnumPaymentQRCodeUrl {
  amount = "amount",
  productName = "productName",
  merchantName = "merchantName",
  merchantOrderNo = "merchantOrderNo",
  dueDate = "dueDate",
  dueTime = "dueTime",
  action = "action",
  shippingInfo = "shippingInfo",
  paymentMethods = "paymentMethods",
  paymentAddress = "paymentAddress",
  transPwd = "transPwd",
  receiptMemo = "receiptMemo",
  virtualAccountBankCode = "virtualAccountBankCode",
  mobilePayChecked = "mobilePayChecked",
  marketBarcodeBankCode = "marketBarcodeBankCode",
}

/** QECode與Url */
export interface IpaymentQRCodeUrl {
  [EnumPaymentQRCodeUrl.amount]: number;
  [EnumPaymentQRCodeUrl.productName]: string;
  [EnumPaymentQRCodeUrl.merchantName]: string;
  [EnumPaymentQRCodeUrl.merchantOrderNo]: string;
  [EnumPaymentQRCodeUrl.dueDate]: string;
  [EnumPaymentQRCodeUrl.dueTime]: string;
  [EnumPaymentQRCodeUrl.action]: string;
  [EnumPaymentQRCodeUrl.shippingInfo]: string;
  [EnumPaymentQRCodeUrl.paymentMethods]: string[];
  [EnumPaymentQRCodeUrl.paymentAddress]: string;
  [EnumPaymentQRCodeUrl.transPwd]: string;
  [EnumPaymentQRCodeUrl.receiptMemo]: string;
  [EnumPaymentQRCodeUrl.virtualAccountBankCode]: string;
  [EnumPaymentQRCodeUrl.mobilePayChecked]: boolean;
  [EnumPaymentQRCodeUrl.marketBarcodeBankCode]: string;
}
export interface IResPaymentQRCodeUrl {
  qrCodeBase64String: string;
  qrCodeUrl: string;
}
export interface IResGetMerchantServices {
  bankName?: string;
  feeType?: string;
  handlingFee?: string;
  serviceItem?: number;
  serviceItemName: string;
  paymentMethod: number;
  bankCode?: string;
}
export interface IgenerateMailtoLink {
  to: string[];
}
export interface IResGenerateMailtoLink {
  mailtoLink: string;
}

export type IquerySystemList = string[];

export interface IquerySystemInfo {
  salesChannel: string;
  pricingScheme: string;
  pricingSchemeName: string;
  merchantCode: string;
}

export interface GeneratePromotionTokenReq {
  salesChannel: string;
  loginSecureword: string;
}

export interface GeneratePromotionTokenRes {
  token: string;
  uuid: string;
}
