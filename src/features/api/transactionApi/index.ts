import { Iresponse, IserverRenderList } from "features/type";
import { FetchBaseQueryMeta } from "@reduxjs/toolkit/query";
import emptySplitApi from "../emptySplitApi";
import {
  EnumGetOrderList,
  IbatchReturnSubmissionPara,
  IbatchReturnSubmissionResult,
  IdownloadReturnListMaster,
  IgetOrderDetails,
  IgetOrderList,
  IgetOrderMaster,
  IgetOrderMasterDownload,
  IqryOrdersReturnCancelReqPara,
  IqryOrdersReturnCancelReqResult,
  IQueryCreditCardTypeOrders,
  IQueryCreditCardTypeOrdersDownload,
  IQueryNotCreditCardTypeOrders,
  IQueryNotCreditCardTypeOrdersDownload,
  IqueryReturnCancelDtl,
} from "./type";

const transactionApi = emptySplitApi.injectEndpoints({
  endpoints: (builder) => ({
    // 查詢交易紀錄清單-ShopPilot 商家後台
    getOrderList: builder.mutation<
      Iresponse<IserverRenderList<IgetOrderList>>,
      IgetOrderMaster
    >({
      query: (body) => ({
        url: `/Transaction/Query/OrderList`,
        method: "POST",
        body,
      }),
    }),
    // 查詢單筆交易紀錄詳細資料-商家後台-(商家用)
    getOrderDetail: builder.mutation<
      Iresponse<IgetOrderDetails>,
      IgetOrderList[EnumGetOrderList.orderNo]
    >({
      query: (orderNo) => ({
        url: `/Transaction/QueryDetails`,
        method: "POST",
        body: { [EnumGetOrderList.orderNo]: orderNo },
      }),
    }),
    // 訂單報表下載 舊版
    downloadOrderListOld: builder.mutation<
      Blob | void,
      IgetOrderMasterDownload
    >({
      query: (body) => ({
        url: `/Transaction/DownloadOrderListOld`,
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
            disposition.split("filename*=UTF-8''")[1] || "訂單查詢報表";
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
    // 訂單報表下載 信用卡
    downloadOrderList: builder.mutation<
      Blob | void,
      IQueryCreditCardTypeOrdersDownload
    >({
      query: (body) => ({
        url: `/Transaction/DownloadOrderList`,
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
            disposition.split("filename*=UTF-8''")[1] || "訂單查詢報表";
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
    // 訂單報表下載 非信用卡
    downloadOrderListNotCreditCard: builder.mutation<
      Blob | void,
      IQueryNotCreditCardTypeOrdersDownload
    >({
      query: (body) => ({
        url: `/Transaction/DownloadOrderList`,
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
            disposition.split("filename*=UTF-8''")[1] || "訂單查詢報表";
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

    /** 查詢退貨交易紀錄清單 */
    qryOrdersReturnCancelReq: builder.mutation<
      Iresponse<IqryOrdersReturnCancelReqResult>,
      IqryOrdersReturnCancelReqPara
    >({
      query: (body: IqryOrdersReturnCancelReqPara) => ({
        url: `/Transaction/Query/ReturnList`,
        method: "POST",
        body,
      }),
    }),
    /** 退貨取消申請_查詢明細API(商家用) */
    queryReturnCancelDtl: builder.mutation<
      Iresponse<IqueryReturnCancelDtl>,
      string
    >({
      query: (orderNo: string) => ({
        url: `/Transaction/QueryReturnCancelDtl`,
        method: "POST",
        body: { orderNo },
      }),
    }),
    /** 批次退貨提交(含單次退貨) */
    batchReturnSubmission: builder.mutation<
      Iresponse<IbatchReturnSubmissionResult>,
      IbatchReturnSubmissionPara
    >({
      query: (body: IbatchReturnSubmissionPara) => ({
        url: "/Transaction/BatchReturnSubmission",
        method: "POST",
        body,
      }),
    }),
    /** 退貨查詢報表下載 */
    downloadReturnList: builder.mutation<
      Blob | void,
      IdownloadReturnListMaster
    >({
      query: (body) => ({
        url: `/Transaction/DownloadReturnList`,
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
            disposition.split("filename*=UTF-8''")[1] || "退貨申請報表";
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
    // 訂單查詢(主檔)
    QueryCreditCardTypeOrders: builder.mutation<
      Iresponse<IserverRenderList<IgetOrderList>>,
      IQueryCreditCardTypeOrders
    >({
      query: (body) => ({
        url: `/Transaction/QueryCreditCardTypeOrders`,
        method: "POST",
        body,
      }),
    }),
    // 訂單查詢(主檔)
    QueryNotCreditCardTypeOrders: builder.mutation<
      Iresponse<IserverRenderList<IgetOrderList>>,
      IQueryNotCreditCardTypeOrders
    >({
      query: (body) => ({
        url: `/Transaction/QueryNotCreditCardTypeOrders`,
        method: "POST",
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  /** 查詢交易紀錄清單-ShopPilot 商家後台 */
  useGetOrderListMutation,
  /** 查詢單筆交易紀錄詳細資料-商家後台-(商家用) */
  useGetOrderDetailMutation,
  /** 訂單報表下載 舊版 */
  useDownloadOrderListOldMutation,
  /** 訂單報表下載 信用卡*/
  useDownloadOrderListMutation,
  /** 訂單報表下載 非信用卡 */
  useDownloadOrderListNotCreditCardMutation,
  /** 查詢退貨交易紀錄清單 */
  useQryOrdersReturnCancelReqMutation,
  /** 退貨取消申請_查詢明細API(商家用) */
  useQueryReturnCancelDtlMutation,
  /** 批次退貨提交(含單次退貨) */
  useBatchReturnSubmissionMutation,
  /** 退貨查詢報表下載 */
  useDownloadReturnListMutation,
  /** 訂單查詢(主檔) */
  useQueryCreditCardTypeOrdersMutation,
  /** 訂單查詢(主檔) */
  useQueryNotCreditCardTypeOrdersMutation,
} = transactionApi;
