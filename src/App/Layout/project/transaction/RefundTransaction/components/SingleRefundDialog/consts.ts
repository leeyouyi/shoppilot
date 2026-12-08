import { IqueryReturnCancelDtl } from "features/api/transactionApi/type";
import { FieldPath } from "react-hook-form";
import { EnumSingleRefundData } from "./enum";
import { DialogForm, IsingleRefundData } from "./type";

export const initSingleRefundData = (): IsingleRefundData => {
  return {
    [EnumSingleRefundData.returnAmount]: "",
    [EnumSingleRefundData.returnDescription]: "",
  };
};

export const initMaster = () => {
  return {
    [EnumSingleRefundData.returnAmount]: "",
    [EnumSingleRefundData.returnDescription]: "",
  };
};
export const initRowDetail = (): IqueryReturnCancelDtl => {
  return {
    amount: "",
    clientIP: "",
    cloudInvoice: "",
    consumerEmail: "",
    consumerName: "",
    consumerPhone: "",
    createDate: "",
    description: "",
    memo1: "",
    memo2: "",
    merchantOrderNo: "",
    orderNo: "",
    refundDate: "",
    returnAmount: "",
    returnMemo: "",
    serviceItem: 0,
    serviceItemName: "",
    returnedAmount: "",
    returnDescription: "",
    totalReturnAmount: "",
    orderStatusName: "",
  };
};

export const nameMaster = (
  field: EnumSingleRefundData
): FieldPath<DialogForm> => `master.${field}`;
