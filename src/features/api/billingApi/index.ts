import { Iresponse, QueryDetailList } from "features/type";
import { FetchBaseQueryMeta } from "@reduxjs/toolkit/dist/query/fetchBaseQuery";
import emptySplitApi from "../emptySplitApi";
import {
  ISettlementBillsInquiryResult,
  IQuerySettlementBillsInquiry,
  ISettlementBillsInquiryDetail,
  IQuerySettlementBillsInquiryDetail,
  IQueryAppropriateResultInquiry,
  IAppropriateResultInquiryResult,
} from "./type";

const billingApi = emptySplitApi.injectEndpoints({
  endpoints: (builder) => ({
    /** 交易結算清單 */
    querySettlementBillsInquiry: builder.mutation<
      Iresponse<ISettlementBillsInquiryResult>,
      IQuerySettlementBillsInquiry
    >({
      query: (body: IQuerySettlementBillsInquiry) => ({
        url: `/Transaction/SettlementBillsInquiry`,
        method: "POST",
        body,
      }),
    }),
    /** 對帳清單明細 */
    queryPaymentInfoDetail: builder.mutation<
      Iresponse<Iresponse<QueryDetailList<ISettlementBillsInquiryDetail>>>,
      IQuerySettlementBillsInquiryDetail
    >({
      query: (body: IQuerySettlementBillsInquiryDetail) => ({
        url: "/Transaction/SettlementBillsInquiryDtls",
        method: "POST",
        body,
      }),
    }),
    /** 對帳查詢_報表下載 */
    queryPaymentInfoDetailReport: builder.mutation<
      Blob | void,
      IQuerySettlementBillsInquiryDetail
    >({
      query: (body: IQuerySettlementBillsInquiryDetail) => ({
        url: "/Transaction/SettlementBillsInquiryDtlReport",
        method: "POST",
        responseType: "arraybuffer",
        body,
        responseHandler: (response) => {
          if (!response.ok) {
            throw new Error(response.statusText);
          }
          return response.blob();
        },
      }),
      transformResponse: async (
        response: Blob | void,
        meta: FetchBaseQueryMeta
      ) => {
        if (response instanceof Blob) {
          const { response: metaResponse } = meta;
          const disposition = decodeURIComponent(
            metaResponse?.headers.get("Content-Disposition") as string
          );
          const fileName =
            disposition.split("filename*=UTF-8''")[1] || "帳務結算查詢明細";
          const contentType = metaResponse?.headers.get(
            "Content-Type"
          ) as string;
          const file = new Blob([response], {
            type: contentType,
          });
          const link = document.createElement("a");
          link.href = window.URL.createObjectURL(file);
          link.setAttribute("download", decodeURIComponent(fileName));
          document.body.appendChild(link);
          link.click();
          window.URL.revokeObjectURL(link.href);
          link.remove();
        }
      },
    }),
    /** 入帳結果查詢 */
    queryAppropriateResultInquiry: builder.mutation<
      Iresponse<IAppropriateResultInquiryResult>,
      IQueryAppropriateResultInquiry
    >({
      query: (body: IQueryAppropriateResultInquiry) => ({
        url: `/Transaction/AppropriateResultInquiry`,
        method: "POST",
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  /**  對帳查詢 */
  useQuerySettlementBillsInquiryMutation,
  /**  對帳清單明細 */
  useQueryPaymentInfoDetailMutation,
  /**  對帳查詢_報表下載 */
  useQueryPaymentInfoDetailReportMutation,
  /**  入帳結果查詢 */
  useQueryAppropriateResultInquiryMutation,
} = billingApi;
