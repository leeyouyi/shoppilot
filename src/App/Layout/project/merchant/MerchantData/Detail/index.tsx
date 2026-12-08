import { Dispatch, SetStateAction } from "react";
import EpageType from "enum/EpageType";
import {
  IbankingInfo,
  IcompanyInfoResult,
  IcompanyOwnerInfoResult,
} from "features/api/merchantApi/type";

import BankingInfoSection from "./component/BankingInfoSection";
import CompanyInfoSection from "./component/CompanyInfoSection";
import CompanyOwnerInfoSection from "./component/CompanyOwnerInfoSection";

interface DetailProps {
  _pageType: [EpageType, Dispatch<SetStateAction<EpageType>>];
  companyInfoResult: IcompanyInfoResult;
  companyOwnerInfoResult: IcompanyOwnerInfoResult;
  bankingInfo: IbankingInfo;
}

/** 基本資料 - 詳細資料 */
const Detail = (props: DetailProps) => {
  const {
    _pageType: [pageType, setPageType],
    companyInfoResult,
    companyOwnerInfoResult,
    bankingInfo,
  } = props;

  return (
    <>
      <CompanyInfoSection
        _pageType={[pageType, setPageType]}
        companyInfoResult={companyInfoResult}
      />
      <CompanyOwnerInfoSection
        companyOwnerInfoResult={companyOwnerInfoResult}
      />
      <BankingInfoSection bankingInfo={bankingInfo} />
    </>
  );
};

export default Detail;
