// Or from '@reduxjs/toolkit/query' if not using the auto-generated hooks
import {
  createApi,
  BaseQueryFn,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { Mutex } from "async-mutex";
import { HOST_API, USE_MOCK } from "config";
import { mockFetch } from "mock/transport";
import { closeLoading, showLoading } from "features/common/commonSlice";
import { closeNotify, notify } from "features/notify/notifySlice";
import { Iresponse } from "features/type";
import APIErrorEnum from "./consts";

export interface RefreshTokenResponse {
  token: string;
  refreshToken: string;
}

// 不需要帶token即可執行的api endpoints清單
const mutex = new Mutex();
const baseQuery = fetchBaseQuery({
  baseUrl: HOST_API,
  credentials: "include",
  timeout: 900000,
  // Demo：改由瀏覽器內的 mock 後端回應，API 模組與頁面完全不需修改
  ...(USE_MOCK && { fetchFn: mockFetch }),
});

/**
 * 執行API的Error Handle
 *  http code 401: 當token過期時，更新token及refreshToken後，執行原本要執行的API，若更新token失敗則代表refreshToken過期，將使用者登出。
 *  Network Error: 回覆使用者[與伺服器連線失敗，請稍後再試]
 *  http code != 200 && http code != 401: 回覆使用者[與伺服器處理異常，請稍後再試]
 * @param args
 * @param api
 * @param extraOptions
 * @returns
 */
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // wait until the mutex is available without locking it
  await mutex.waitForUnlock();
  // 模擬token過期(測試用)
  // api.dispatch(
  //   updateUserData({
  //     token: '',
  //     refreshToken: (api.getState() as RootState).user.refreshToken,
  //   }),
  // );
  api.dispatch(showLoading());
  let result = await baseQuery(args, api, extraOptions);

  if (result.error) {
    if (result.error.status === 401) {
      // checking whether the mutex is locked
      if (!mutex.isLocked()) {
        const release = await mutex.acquire();
        try {
          const refreshResult = (
            await baseQuery(
              {
                url: `/Refresh`,
                method: "POST",
              },
              api,
              extraOptions
            )
          ).data as Iresponse<RefreshTokenResponse>;
          if (refreshResult.status === 0) {
            // retry the initial query
            result = await baseQuery(args, api, extraOptions);
          } else {
            api.dispatch(
              notify({
                type: "failure",
                header: "",
                title: APIErrorEnum.TOKEN_EXPIRED,
                message: "",
                autohide: false,
                delay: 2000,
                onClose: () => {
                  api.dispatch(closeNotify());
                },
              })
            );
            // api.dispatch(logout());
            window.location.hash = "#/login";
          }
        } catch (_error) {
          api.dispatch(
            notify({
              type: "failure",
              header: "",
              title: APIErrorEnum.TOKEN_EXPIRED,
              message: "",
              autohide: false,
              delay: 2000,
              onClose: () => {
                api.dispatch(closeNotify());
              },
            })
          );
          // api.dispatch(logout());
          window.location.hash = "#/login";
        } finally {
          // release must be called once the mutex should be released again.
          release();
        }
      } else {
        // wait until the mutex is available without locking it
        await mutex.waitForUnlock();
        result = await baseQuery(args, api, extraOptions);
      }
    }
    // Network Error Ex. 1. Server is dead 2. Cors
    else if (result.error.status === "FETCH_ERROR") {
      api.dispatch(
        notify({
          type: "failure",
          header: "",
          title: APIErrorEnum.CONNECTION,
          message: "",
          autohide: false,
          delay: 2000,
          onClose: () => {
            api.dispatch(closeNotify());
          },
        })
      );
    }
    // rest http status code Ex. not in (200, 401)
    else {
      api.dispatch(
        notify({
          type: "failure",
          header: "",
          title: APIErrorEnum.SERVER,
          message: "",
          autohide: false,
          delay: 2000,
          onClose: () => {
            api.dispatch(closeNotify());
          },
        })
      );
    }
  }

  api.dispatch(closeLoading());

  return result;
};

/**
 * 參考資料
 * https://redux.js.org/tutorials/essentials/part-7-rtk-query-basics#defining-an-api-slice
 * https://medium.com/nmc-techblog/rtk-query-best-practices-e0296d1679e6
 * https://redux-toolkit.js.org/rtk-query/usage/code-splitting
 */

// initialize an empty api service that we'll inject endpoints into later as needed
const emptySplitApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
});

export default emptySplitApi;
