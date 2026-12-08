import { useGetEnumQuery } from "features/api/commonApi";
import { useEffect, useState } from "react";
import { option2Trans } from "ui-kit/consts";
import { Ioption, IopTrs } from "ui-kit/type";

export interface IgetEnum extends Ioption {
  key: EnumTransStatus;
  value: string;
}

export enum EnumGetEnum {
  訂單查詢 = "OrderStatus",
  退貨申請 = "ReturnStatus",
}
/** 訂單狀態 */
export enum EnumTransStatus {
  "全部" = "0",
  "已付款" = "1",
  "付款失敗" = "2",
  "退貨處理中" = "3",
  "退貨(取消)完成" = "4",
  "尚未退貨" = "5",
  "部份退貨" = "6",
}

/** 交易類別 OpTrs */
const useGetEnumOpTrs = (target: EnumGetEnum): IopTrs<IgetEnum> => {
  const [option, setOption] = useState<IgetEnum[]>([]);

  const { data, refetch } = useGetEnumQuery(target);

  // 手動重新調用 API
  const handleRefresh = () => {
    refetch();
  };

  useEffect(() => {
    setOption(
      (data?.data || []).map((obj) => ({
        ...obj,
        value: String(obj.key),
        label: obj.value,
      }))
    );
  }, [data]);

  useEffect(() => {
    handleRefresh();
  }, [target]);

  return option2Trans(option);
};

export default useGetEnumOpTrs;
