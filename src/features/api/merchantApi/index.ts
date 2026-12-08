import { NodeModel } from "components/Tree/type";
import { Iresponse } from "features/type";
import emptySplitApi from "../emptySplitApi";
import {
  IbankingInfo,
  IcompanyInfoResult,
  IcompanyOwnerInfoResult,
  IserviceDataMaster,
  IserviceDataDetail,
  IuserMenu,
  IuserMenuDetail,
  ImenuTree,
  IresquestMerchantData,
  IResPaymentQRCodeUrl,
  IpaymentQRCodeUrl,
  IResGetMerchantServices,
  IgenerateMailtoLink,
  IResGenerateMailtoLink,
  IquerySystemList,
  IquerySystemInfo,
  GeneratePromotionTokenRes,
  GeneratePromotionTokenReq,
} from "./type";

const merchantApi = emptySplitApi.injectEndpoints({
  endpoints: (builder) => ({
    // 取得店家基本資料
    merchantData: builder.mutation<
      Iresponse<{
        basicInfo: IcompanyInfoResult;
        personInChargeInfo: IcompanyOwnerInfoResult;
        accountInfo: IbankingInfo;
      }>,
      IresquestMerchantData
    >({
      query: (body) => ({
        url: `/QueryMerchantData`,
        method: "POST",
        body,
      }),
    }),
    // 編輯店家基本資料
    updateMerchantData: builder.mutation<Iresponse<null>, FormData>({
      query: (body) => ({
        url: `/UpdateQueryMerchantDataForCompany`,
        method: "POST",
        // headers: { 'content-type': 'multipart/form-data' },
        body,
      }),
    }),
    // 合約查詢&服務設定
    serviceData: builder.query<Iresponse<IserviceDataMaster>, string>({
      query: (memberId: string) => ({
        url: `/ContractContentReview/${memberId}`,
        method: "GET",
      }),
    }),
    /** 儲存服務設定
     *
     *  merchantServices只需帶id/isMessage/checkUrl
     */
    saveMerchantServiceList: builder.mutation<
      Iresponse<null>,
      {
        merchantServices: IserviceDataDetail[];
      }
    >({
      query: ({ merchantServices }) => ({
        url: `/SaveMerchantServiceList`,
        method: "POST",
        body: { merchantServices },
      }),
    }),

    /** 功能選單 */
    getMenuTree: builder.mutation<Iresponse<NodeModel<ImenuTree>[]>, void>({
      query: () => ({
        url: `/GetMenuTree`,
        method: "POST",
      }),
    }),
    /** 使用者代號建立 */
    createUserCode: builder.mutation<Iresponse<null>, IuserMenuDetail>({
      query: (body) => ({
        url: `/CreateUserCode`,
        method: "POST",
        body,
      }),
    }),
    /** 使用者代號儲存 */
    saveUserCode: builder.mutation<Iresponse<null>, IuserMenuDetail>({
      query: (body) => ({
        url: `/SaveUserCode`,
        method: "POST",
        body,
      }),
    }),
    /** 使用者代號刪除 */
    deleteUserCode: builder.mutation<Iresponse<null>, string>({
      query: (user_code) => ({
        url: `/DeleteUserCode/${user_code}`,
        method: "DELETE",
      }),
    }),
    /** 帳戶使用者登入權限清單 */
    getUserMenuList: builder.mutation<Iresponse<IuserMenu[]>, string>({
      query: (merchantAccount) => ({
        url: `/GetUserMenuList?merchantAccount=${merchantAccount}`,
        method: "GET",
      }),
    }),
    /** 登出 */
    logout: builder.mutation<Iresponse<null>, void>({
      query: () => ({
        url: `/Logout`,
        method: "POST",
      }),
    }),
    /** 查詢權限清單明細 */
    getUserMenuDetail: builder.mutation<Iresponse<ImenuTree[]>, void>({
      query: () => ({
        url: `/GetMenuTree`,
        method: "POST",
      }),
    }),
    /** 產生快速付款連結(QRCode 與 網址) */
    getQRCodeUrl: builder.mutation<
      Iresponse<IResPaymentQRCodeUrl>,
      IpaymentQRCodeUrl
    >({
      query: (body) => ({
        url: `/PaymentQRCodeUrl/Create`,
        method: "POST",
        body,
      }),
    }),
    /** 查詢店家現有的付款方式 */
    getMerchantServices: builder.query<IResGetMerchantServices[], string>({
      query: (memberId: string) => ({
        url: `/GetMerchantServices/${memberId}`,
        method: "GET",
      }),
    }),
    /** 產生信件連結 */
    generateMailtoLink: builder.mutation<
      Iresponse<IResGenerateMailtoLink>,
      IgenerateMailtoLink
    >({
      query: (body) => ({
        url: `/GenerateMailtoLink`,
        method: "POST",
        body,
      }),
    }),
    /** 新增系統資訊 */
    getQuerySystemInfo: builder.query<Iresponse<IquerySystemList>, void>({
      query: () => ({
        url: `/Common/QuerySystemInfo`,
        method: "GET",
      }),
    }),
    /** 取得定價方案資訊(含服務代號及系統使用者代號) */
    getPricingSchemeInfo: builder.query<Iresponse<IquerySystemInfo>, string>({
      query: (memberId: string) => ({
        url: `/GetPricingSchemeInfo/${memberId}`,
        method: "GET",
      }),
    }),
    /** 產生協銷密碼 */
    generatePromotionToken: builder.mutation<
      Iresponse<GeneratePromotionTokenRes>,
      GeneratePromotionTokenReq
    >({
      query: (body) => ({
        url: `/Common/GeneratePromotionToken`,
        method: "POST",
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useMerchantDataMutation, // 基本資料
  useUpdateMerchantDataMutation, // 基本資料 - 修改資料
  useServiceDataQuery, // 合約內容檢視
  useSaveMerchantServiceListMutation, // 合約內容檢視 - 儲存提交
  /** 功能選單 */
  useGetMenuTreeMutation,
  /** 使用者代號建立 */
  useCreateUserCodeMutation,
  /** 使用者代號儲存 */
  useSaveUserCodeMutation,
  /** 使用者代號刪除 */
  useDeleteUserCodeMutation,
  /** 帳戶使用者登入權限清單 */
  useGetUserMenuListMutation,
  /** 登出 */
  useLogoutMutation,
  /** 查詢權限清單明細 */
  useGetUserMenuDetailMutation,
  /** 產生快速付款連結(QRCode 與 網址 */
  useGetQRCodeUrlMutation,
  /** 查詢店家現有的付款方式 */
  useGetMerchantServicesQuery,
  /** 產生快速付款連結(QRCode 與 網址 */
  useGenerateMailtoLinkMutation,
  /** 新增系統資訊 */
  useGetQuerySystemInfoQuery,
  /** 取得定價方案資訊(含服務代號及系統使用者代號) */
  useGetPricingSchemeInfoQuery,
  /** 產生協銷密碼 */
  useGeneratePromotionTokenMutation,
} = merchantApi;
