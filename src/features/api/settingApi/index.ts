import { Iresponse, IserverRenderList } from "features/type";
import { YNEnum } from "ui-kit/consts";
import emptySplitApi from "../emptySplitApi";
import { IResSystemLoginRecord, IsystemLoginRecord } from "./type";

const settingApi = emptySplitApi.injectEndpoints({
  endpoints: (builder) => ({
    // 忘記密碼
    forgetPassword: builder.mutation({
      query: ({ taxIdNumber, userId, email, memberId }) => ({
        url: `/ForgetPassword`,
        method: "POST",
        body: { taxIdNumber, userId, email, memberId },
      }),
    }),
    // 驗證忘記密碼的token
    validateForgetPasswordToken: builder.query({
      query: ({ ValidateToken }) => ({
        url: `/ValidateForgetPasswordToken`,
        method: "POST",
        body: { ValidateToken },
      }),
    }),
    // 重設密碼
    resetPassword: builder.mutation({
      query: ({ token, password, confirmPassword }) => ({
        url: `/ResetPassword`,
        method: "POST",
        body: { token, password, confirmPassword },
      }),
    }),
    // 修改登入密碼
    changePassword: builder.mutation<
      Iresponse<{ passwordChanged: YNEnum; forceLogout: YNEnum }>,
      // oldPassword, validateToken擇一
      {
        oldPassword?: string;
        newPassword: string;
        confirmedNewPassword?: string;
        validateToken?: string;
      }
    >({
      query: ({
        oldPassword,
        newPassword,
        confirmedNewPassword,
        validateToken,
      }) => ({
        url: `/ChangePassword`,
        method: "POST",
        body: { oldPassword, newPassword, confirmedNewPassword, validateToken },
      }),
    }),
    /** 修改操作密碼 */
    changeTransactionPassword: builder.mutation<
      Iresponse<null>,
      {
        oriPassword?: string;
        newPassword: string;
      }
    >({
      query: ({ oriPassword, newPassword }) => ({
        url: `/Transaction/ChangeTransactionPassword`,
        method: "POST",
        body: { oriPassword, newPassword },
      }),
    }),
    /** 登入記錄查詢 */
    systemLoginRecord: builder.mutation<
      Iresponse<IserverRenderList<IResSystemLoginRecord>>,
      IsystemLoginRecord
    >({
      query: (body) => ({
        url: `/SystemLoginRecord`,
        method: "POST",
        body,
      }),
    }),
    // 修改登入密碼
    updateUserId: builder.mutation<
      Iresponse<null>,
      {
        oldUserId: string;
        newUserId: string;
        confirmNewUserId: string;
      }
    >({
      query: ({ oldUserId, newUserId, confirmNewUserId }) => ({
        url: `/Common/UpdateUserId`,
        method: "POST",
        body: { oldUserId, newUserId, confirmNewUserId },
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useForgetPasswordMutation, // 忘記密碼 - (發送驗證碼到email)
  useValidateForgetPasswordTokenQuery, // 驗證忘記密碼驗證碼
  useResetPasswordMutation, // 重設密碼 - 驗證emaill後重設密碼
  useChangePasswordMutation, // 修改密碼 - 忘記密碼or密碼設定
  useChangeTransactionPasswordMutation, // 修改操作密碼
  /** 登入記錄查詢 */
  useSystemLoginRecordMutation, // 修改操作密碼
  useUpdateUserIdMutation, // 更新使用者ID
} = settingApi;
