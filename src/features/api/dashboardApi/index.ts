import { Iresponse } from "features/type";
import { IgetOrderList } from "features/api/transactionApi/type";
import { SystemNotificationRes } from "features/api/systemApi/type";
import emptySplitApi from "../emptySplitApi";

export interface IdashboardSummary {
  revenue30: number;
  orders30: number;
  avgOrder: number;
  pendingReturns: number;
  toShip: number;
  trend: { date: string; revenue: number; orders: number }[];
  byPayment: { name: string; value: number }[];
  latestOrders: IgetOrderList[];
  notifications: SystemNotificationRes[];
}

const dashboardApi = emptySplitApi.injectEndpoints({
  endpoints: (builder) => ({
    /** 營運儀表板摘要 */
    getDashboardSummary: builder.query<Iresponse<IdashboardSummary>, void>({
      query: () => ({ url: "/Dashboard/Summary" }),
    }),
  }),
  overrideExisting: false,
});

export const { useGetDashboardSummaryQuery } = dashboardApi;
