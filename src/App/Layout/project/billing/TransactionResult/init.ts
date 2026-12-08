import { addDays, subDays } from "date-fns";
import { FIRST_PAGE } from 'components/Table/consts';
import {
  EnumQuerySettlementBillsInquiry,
  EnumSettlementBillsInquiryResult,
  IQuerySettlementBillsInquiry,
  ISettlementBillsInquiryResult,
  ISettlementBillsInquiryResultList,
} from 'features/api/billingApi/type';
import { EnumPaymentType } from 'hooks/common/useGetPaymentTypesOpTrs';
import { FieldPath } from 'react-hook-form';

// #region Master

export interface Imaster
  extends Omit<
    IQuerySettlementBillsInquiry,
    | EnumQuerySettlementBillsInquiry.expectedAppropriateDateStart
    | EnumQuerySettlementBillsInquiry.expectedAppropriateDateEnd
    | EnumQuerySettlementBillsInquiry.serviceItem
  > {
  [EnumQuerySettlementBillsInquiry.serviceItem]: EnumPaymentType;
  [EnumQuerySettlementBillsInquiry.expectedAppropriateDateStart]: Date | null;
  [EnumQuerySettlementBillsInquiry.expectedAppropriateDateEnd]: Date | null;
}

export const useInitMaster = (): Imaster => {
  return {
    [EnumQuerySettlementBillsInquiry.page]: FIRST_PAGE,
    [EnumQuerySettlementBillsInquiry.pageSize]: 10,
    [EnumQuerySettlementBillsInquiry.serviceItem]: EnumPaymentType.全部,
    [EnumQuerySettlementBillsInquiry.expectedAppropriateDateStart]: subDays(new Date(), 29),
    [EnumQuerySettlementBillsInquiry.expectedAppropriateDateEnd]: addDays(new Date(), 7),
  };
};

export const nameMaster = (
  field: EnumQuerySettlementBillsInquiry,
): FieldPath<TransactionResultForm> => `master.${field}`;

// #endregion Master

// #region Detail
export interface IdetailList extends ISettlementBillsInquiryResultList {
  id: number | string;
}
export interface Idetail
  extends Omit<
    ISettlementBillsInquiryResult,
    EnumSettlementBillsInquiryResult.resultList
  > {
  [EnumSettlementBillsInquiryResult.resultList]: IdetailList[];
}

export const useInitDetail = (): Idetail => {
  return {
    [EnumSettlementBillsInquiryResult.page]: FIRST_PAGE,
    [EnumSettlementBillsInquiryResult.totalCount]: 0,
    [EnumSettlementBillsInquiryResult.totalPage]: 10,
    [EnumSettlementBillsInquiryResult.resultList]: [],
  };
};

// #endregion Detail

// #region Other

export interface TransactionResultForm {
  master: Imaster;
  detail: Idetail;
}

// #endregion Other
