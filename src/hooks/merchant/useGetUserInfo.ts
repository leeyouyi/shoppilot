import { useEffect } from "react";
import useNotify from "utils/useNotify";
import { setUserInfo } from "features/user/userInfoSlice";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { EnumRouter } from "App/consts";
import useAxios from "axios/useAxios";
import { MethodEnum } from "axios/type";
import EapiUrl from "axios/EapiUrl";
import { selectResetUserInfoKey } from "features/common/commonSlice";

// #region 取得登入的使用者資訊
export const EuserInfo = {
  /** 商店帳號 */
  merchantAccount: "merchantAccount",
  /** 公司名稱 */
  merchantName: "merchantName",
  /** 營業行銷名稱(品牌名稱) */
  marketingName: "marketingName",
  /** 是否曾經變更店家登入密碼，N：否，Y：是 */
  passwordChanged: "passwordChanged",
  /** 商店統編/身分證號 */
  taxIdNumber: "taxIdNumber",
  /** 是否有管理者權限，N：否，Y：是 */
  isMerchantAdmin: "isMerchantAdmin",
  /** 使用者代號 */
  userId: "userId",
  /** 密碼到期日 */
  passwordExpireDate: "passwordExpireDate",
  /** 密碼是否於10天內到期 */
  passwordexpirein10days: "passwordexpirein10days",
  /** 密碼逾期天數 */
  passwordExpireDays: "passwordExpireDays",
  /** 商店代號 */
  memberId: "memberId",
  /** 是否為該統編之最高管理權限 */
  isPowerAdmin: "isPowerAdmin",
  /** 身分名稱 */
  identityName: "identityName",
} as const;

export interface IuserInfo {
  [EuserInfo.merchantAccount]: string;
  [EuserInfo.merchantName]: string;
  [EuserInfo.marketingName]: string;
  [EuserInfo.passwordChanged]: boolean;
  [EuserInfo.taxIdNumber]: string;
  [EuserInfo.isMerchantAdmin]: boolean;
  [EuserInfo.userId]: string;
  [EuserInfo.passwordExpireDate]: string;
  [EuserInfo.passwordexpirein10days]: boolean;
  [EuserInfo.passwordExpireDays]: string;
  [EuserInfo.memberId]: string;
  [EuserInfo.isPowerAdmin]: boolean;
  [EuserInfo.identityName]: string;
}

export const initUserInfo: IuserInfo = {
  [EuserInfo.merchantAccount]: "",
  [EuserInfo.merchantName]: "",
  [EuserInfo.marketingName]: "",
  [EuserInfo.passwordChanged]: false,
  [EuserInfo.taxIdNumber]: "",
  [EuserInfo.isMerchantAdmin]: false,
  [EuserInfo.userId]: "",
  [EuserInfo.passwordExpireDate]: "",
  [EuserInfo.passwordexpirein10days]: false,
  [EuserInfo.passwordExpireDays]: "",
  [EuserInfo.memberId]: "",
  [EuserInfo.isPowerAdmin]: false,
  [EuserInfo.identityName]: "",
};
// #endregion 取得登入的使用者資訊

/** 取得登入的使用者資訊 */
const useGetUserInfo = (): void => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { doAxios } = useAxios();
  const { apiNotify } = useNotify();

  const resetUserInfoKey = useAppSelector(selectResetUserInfoKey);

  const init = async () => {
    const response = await doAxios<null, IuserInfo>(
      MethodEnum.get,
      EapiUrl.E19
    );

    const { apiSuccess, data } = apiNotify(response?.data, false);
    if (apiSuccess) {
      dispatch(setUserInfo(data));
    } else {
      navigate(EnumRouter.登入);
    }
  };

  useEffect(() => {
    init();
  }, [resetUserInfoKey]);
};

export default useGetUserInfo;
