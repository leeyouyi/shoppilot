import EpageType from 'enum/EpageType';
import {
  EnumCompanyOwnerInfoResult,
  IbankingInfo,
  IcompanyInfoResult,
  IcompanyOwnerInfoResult,
} from 'features/api/merchantApi/type';

export interface MerchantForm {
  companyInfoResult: IcompanyInfoResult;
  companyOwnerInfoResult: Omit<
    IcompanyOwnerInfoResult,
    EnumCompanyOwnerInfoResult.dateOfBirth
  > & {
    [EnumCompanyOwnerInfoResult.dateOfBirth]: Date | null;
  };
  bankingInfo: IbankingInfo;
}

export interface MerchantDataState {
  pageType: EpageType;
  companyInfoResult: IcompanyInfoResult;
  companyOwnerInfoResult: IcompanyOwnerInfoResult;
  bankingInfo: IbankingInfo;
}
