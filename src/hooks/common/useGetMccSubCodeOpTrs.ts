import { useGetMccSubCodeQuery } from "features/api/commonApi";
import { useEffect, useState } from "react";
import { option2Trans } from "ui-kit/consts";
import { IopTrs } from "ui-kit/type";
import { Ibank } from "./useGetBankOpTrs";

export interface ImccSub extends Ibank {
  subCode: string;
  subItem: string;
}

/** 商品子類別 OpTrs */
const useGetMccSubCodeOpTrs = (mccCode: string): IopTrs<ImccSub> => {
  const [option, setOption] = useState<ImccSub[]>([]);

  const { data, refetch } = useGetMccSubCodeQuery(mccCode);

  // 手動重新調用 API
  const handleRefresh = () => {
    refetch();
  };

  useEffect(() => {
    setOption(
      (data?.data || []).map((obj) => ({
        ...obj,
        value: obj.subCode,
        label: obj.subItem,
      }))
    );
  }, [data]);

  useEffect(() => {
    handleRefresh();
  }, []);

  return option2Trans(option);
};

export default useGetMccSubCodeOpTrs;
