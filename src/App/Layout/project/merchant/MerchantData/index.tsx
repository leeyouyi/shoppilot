import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { useMerchantDataMutation } from "features/api/merchantApi";
// import { selectUserInfo } from 'features/user/userInfoSlice';
import EpageType from "enum/EpageType";
import {
  IresquestMerchantData,
  useInitBankingInfo,
  useInitCompanyInfoResult,
  useInitCompanyOwnerInfoResult,
} from "features/api/merchantApi/type";
import useNotify from "utils/useNotify";
import { closeLoading, showLoading } from "features/common/commonSlice";
import { selectLoginInfo } from "features/loginInfo/loginInfoSlice";
import Detail from "./Detail";
import { MerchantDataState } from "./type";
import Edit from "./Edit";

/** 基本資料 - 主頁 */
const MerchantData = (): JSX.Element => {
  const dispatch = useAppDispatch();
  // const { merchantAccount } = useAppSelector(selectUserInfo);
  const loginInfo = useAppSelector(selectLoginInfo);
  // const loginInfo = useSelector((state: RootState) => state.loginInfo);
  const { taxIdNumber, memberId } = loginInfo;
  const [merchantData] = useMerchantDataMutation();
  const { showNotify } = useNotify();

  // #region state
  const initState: MerchantDataState = {
    pageType: EpageType.查看,
    companyInfoResult: useInitCompanyInfoResult(),
    companyOwnerInfoResult: useInitCompanyOwnerInfoResult(),
    bankingInfo: useInitBankingInfo(),
  };
  const [pageType, setPageType] = useState(initState.pageType);
  const [companyInfoResult, setCompanyInfoResult] = useState(
    initState.companyInfoResult
  );
  const [companyOwnerInfoResult, setCompanyOwnerInfoResult] = useState(
    initState.companyOwnerInfoResult
  );
  const [bankingInfo, setBankingInfo] = useState(initState.bankingInfo);
  // #endregion state

  /** 取得詳細資料 */
  const getMerchantData = async (params: IresquestMerchantData) => {
    dispatch(showLoading);
    const response = await merchantData(params).unwrap();
    dispatch(closeLoading);

    const { status, msg } = response;
    if (status !== 0) {
      showNotify({ title: msg, type: "failure" });
      return;
    }
    const {
      basicInfo: newCompanyInfoResult,
      personInChargeInfo: newCompanyOwnerInfoResult,
      accountInfo: newBankingInfo,
    } = response?.data || {};

    setCompanyInfoResult(newCompanyInfoResult);
    setCompanyOwnerInfoResult(newCompanyOwnerInfoResult);
    setBankingInfo(newBankingInfo);
  };

  useEffect(() => {
    const params = {
      memberId,
      taxIdNumber,
    };
    getMerchantData(params);
  }, []);

  return (
    <>
      {pageType === EpageType.查看 && (
        <Detail
          _pageType={[pageType, setPageType]}
          companyInfoResult={companyInfoResult}
          companyOwnerInfoResult={companyOwnerInfoResult}
          bankingInfo={bankingInfo}
        />
      )}
      {pageType === EpageType.編輯 && (
        <Edit
          _pageType={[pageType, setPageType]}
          companyInfoResult={companyInfoResult}
          companyOwnerInfoResult={companyOwnerInfoResult}
          bankingInfo={bankingInfo}
          getMerchantData={getMerchantData}
        />
      )}
    </>
  );
};

export default MerchantData;
