import { Iresponse } from "features/type";
import emptySplitApi from "../emptySplitApi";
import { SystemNotificationRes } from "./type";

const systemApi = emptySplitApi.injectEndpoints({
  endpoints: (builder) => ({
    /** 維護公告查詢 */
    getSystemNotification: builder.query<
      Iresponse<SystemNotificationRes[]>,
      void
    >({
      query: () => ({
        url: "/Common/QuerySystemNotification",
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  /**   維護公告查詢*/
  useGetSystemNotificationQuery,
} = systemApi;
