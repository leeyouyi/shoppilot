import { Iresponse } from "features/type";
import { Icity } from "hooks/common/useGetCityOpTrs";
import { Ibank } from "hooks/common/useGetBankOpTrs";
import { IbranchBank } from "hooks/common/useGetBranchBanksOpTrs";
import { Imcc } from "hooks/common/useGetMccCodeOpTrs";
import { ImccSub } from "hooks/common/useGetMccSubCodeOpTrs";
import { IcityCode } from "hooks/common/useGetPostCodeOpTrs";
import { IgetPaymentType } from "hooks/common/useGetPaymentTypesOpTrs";
import { EnumGetEnum, IgetEnum } from "hooks/common/useGetEnumOpTrs";
import emptySplitApi from "../emptySplitApi";
import { IgetSalesChannels } from "hooks/common/useGetSalesChannelsOpTrs";

const commonApi = emptySplitApi.injectEndpoints({
  endpoints: (builder) => ({
    // 取得城市代碼
    getCity: builder.query<Iresponse<Icity[]>, void>({
      query: () => ({
        url: "/Common/GetCity",
      }),
    }),
    // 取得該城市的行政區及郵遞區號
    getPostCode: builder.query<Iresponse<IcityCode[]>, string>({
      query: (cityCode: string) => ({
        url: "/Common/GetPostCode",
        method: "POST",
        body: { cityCode },
      }),
    }),
    // 取得銀行代號及名稱
    getBanks: builder.query<Iresponse<Ibank[]>, void>({
      query: () => ({
        url: "/Common/GetBanks",
      }),
    }),
    // 取得分行資訊
    getBranchBanks: builder.mutation<Iresponse<IbranchBank[]>, string>({
      query: (bankCode: string) => ({
        url: "/Common/GetBranchBanks",
        method: "POST",
        body: { bankCode },
      }),
    }),
    // 取得主要商品類別名稱及代碼
    getMccCode: builder.query<Iresponse<Imcc[]>, void>({
      query: () => ({
        url: "/Common/GetMccCode",
      }),
    }),
    getMccSubCode: builder.query<Iresponse<ImccSub[]>, string>({
      query: (code: string) => ({
        url: "/Common/GetMccSubCode",
        method: "POST",
        body: { code },
      }),
    }),
    // 取得付款方式
    getPaymentTypes: builder.query<
      Iresponse<IgetPaymentType[]>,
      { isCreditCardType?: boolean }
    >({
      query: (isCreditCardType) => ({
        url: "/Common/GetPaymentTypes",
        params: isCreditCardType,
      }),
    }),
    // 取得所有付款方式
    getPaymentTypesAll: builder.query<Iresponse<IgetPaymentType[]>, void>({
      query: () => ({
        url: "/Common/GetPaymentTypesAll",
      }),
    }),
    // 取得該商店代號之付款方式下拉選單
    getPaymentTypesByMemberId: builder.query<
      Iresponse<IgetPaymentType[]>,
      string
    >({
      query: (memberId: string) => ({
        url: `/Common/GetPaymentTypesByMemberId/${memberId}`,
      }),
    }),
    // 取得銷售通路
    getSalesChannels: builder.query<Iresponse<IgetSalesChannels[]>, string>({
      query: (taxIdNumber: string) => ({
        url: `/GetSalesChannels/${taxIdNumber}`,
      }),
    }),
    // 取得各種列舉
    getEnum: builder.query<Iresponse<IgetEnum[]>, EnumGetEnum>({
      query: (enumName: EnumGetEnum) => ({
        method: "GET",
        url: `/Common/GetEnum?enumName=${enumName}`,
      }),
    }),
    /** 取得登入圖形驗證 */
    getCaptcha: builder.mutation<Iresponse<IgetCaptcha>, void>({
      query: () => ({
        method: "GET",
        url: "/Common/Captcha",
      }),
    }),
  }),
  overrideExisting: false,
});

export interface IgetCaptcha {
  id: string;
  imgBuffer: string;
}

export const {
  useGetEnumQuery,
  /** 基本資料 - 縣市別下拉式選單 */
  useGetCityQuery,
  /** 基本資料 - 郵遞區號 + 區域下拉式選單 */
  useGetPostCodeQuery,
  /** 商店資料(收款帳戶) - 銀行名稱下拉式選單 */
  useGetBanksQuery,
  /** 商店資料(收款帳戶) - 分行名稱下拉式選單 */
  useGetBranchBanksMutation,
  /** 商店資料(公司資訊) - 主要商品類別 */
  useGetMccCodeQuery,
  /** 商店資料(公司資訊) - 商品子類別 */
  useGetMccSubCodeQuery,
  /** 交易查詢 - 取得付款方式 */
  useGetPaymentTypesQuery,
  /** 交易查詢 - 取得所有付款方式 */
  useGetPaymentTypesAllQuery,
  /** 取得該商店代號之付款方式下拉選單 */
  useGetPaymentTypesByMemberIdQuery,
  /** 取得銷售通路 */
  useGetSalesChannelsQuery,
  /** 取得登入圖形驗證 */
  useGetCaptchaMutation,
} = commonApi;
