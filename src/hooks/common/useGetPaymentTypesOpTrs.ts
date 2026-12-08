import { useGetPaymentTypesQuery } from "features/api/commonApi";
import { useEffect, useState } from "react";
import { option2Trans } from "ui-kit/consts";
import { Ioption, IopTrs } from "ui-kit/type";

export enum EnumPaymentType {
  "全部" = "0",
  "信用卡" = "1",
  "行動支付" = "2",
  "ATM 轉帳" = "3",
  "超商取貨付款" = "4",
}

export interface IgetPaymentType extends Ioption {
  paymentType: string;
  paymentTypeName: string;
}

/** 付款方式選單、付款方式 OpTrs */
const useGetPaymentTypesOpTrs = (
  isCreditCardType?: boolean
): IopTrs<IgetPaymentType> => {
  const [option, setOption] = useState<IgetPaymentType[]>([]);

  const { data, refetch } = useGetPaymentTypesQuery({ isCreditCardType });

  // 手動重新調用 API
  const handleRefresh = () => {
    refetch();
  };

  useEffect(() => {
    setOption(
      (data?.data || []).map((obj) => ({
        ...obj,
        value: String(obj.paymentType),
        label: obj.paymentTypeName,
      }))
    );
  }, [data]);

  useEffect(() => {
    handleRefresh();
  }, []);

  return option2Trans(option);
};

export default useGetPaymentTypesOpTrs;
