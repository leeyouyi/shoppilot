import {
  EnumSettlementBillsInquiryDetailResult,
  EnumSettlementBillsInquiryResult,
  ISettlementBillsInquiryDetail,
  ISettlementBillsInquiryDetailResult,
} from "features/api/billingApi/type";
import { FIRST_PAGE } from "components/Table/consts";
import { IdetailList } from "App/Layout/project/billing/TransactionResult/init";

export interface IpaymentInfoDetail extends ISettlementBillsInquiryDetail {
  id: number | string;
}

// export interface IQueryDetailList {
//   detailList: Idetail;
// }

export interface Idetail
  extends Omit<
    ISettlementBillsInquiryDetailResult,
    EnumSettlementBillsInquiryDetailResult.resultList
  > {
  [EnumSettlementBillsInquiryDetailResult.resultList]: IpaymentInfoDetail[];
}

export interface DetailProps {
  data: Idetail;
  row: IdetailList;
  handleSearch: (row: IdetailList, page?: number, pageSize?: number) => void;
}

export const useInitDetail = (): Idetail => {
  return {
    [EnumSettlementBillsInquiryResult.page]: FIRST_PAGE,
    [EnumSettlementBillsInquiryResult.totalCount]: 0,
    [EnumSettlementBillsInquiryResult.totalPage]: 10,
    [EnumSettlementBillsInquiryResult.resultList]: [],
  };
};
