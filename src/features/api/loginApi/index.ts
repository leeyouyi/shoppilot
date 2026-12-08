import { Iresponse } from "features/type";
import emptySplitApi from "../emptySplitApi";
import { IloginRequest, IloginInfo, IgetRemember } from "./type";

const loginApi = emptySplitApi.injectEndpoints({
  endpoints: (builder) => ({
    // 取得記住資訊
    getRemember: builder.query<Iresponse<IgetRemember>, string>({
      query: (str: string) => ({
        url: `/GetRememberedUserId/${str}`,
      }),
    }),
    // 登入
    login: builder.mutation<Iresponse<IloginInfo>, IloginRequest>({
      query: (body) => ({
        url: `/Login`,
        method: "POST",
        body,
      }),
    }),
    // 更新token
    refreshToken: builder.mutation({
      query: ({ accountName, token, refreshToken }) => ({
        url: `/Refresh`,
        method: "POST",
        body: {
          accountName,
          token,
          refreshToken,
        },
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetRememberQuery,
  useLoginMutation, // 登入畫面
  useRefreshTokenMutation,
} = loginApi;
