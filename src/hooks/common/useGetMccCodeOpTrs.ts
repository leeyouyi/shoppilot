import { useGetMccCodeQuery } from "features/api/commonApi";
import { useEffect, useState } from "react";
import { option2Trans } from "ui-kit/consts";
import { Ioption, IopTrs } from "ui-kit/type";

export interface Imcc extends Ioption {
  code: string;
  item: string;
}

/** 主要商品類別 OpTrs */
const useGetMccCodeOpTrs = (): IopTrs<Imcc> => {
  const [option, setOption] = useState<Imcc[]>([]);

  const { data, refetch } = useGetMccCodeQuery();

  // 手動重新調用 API
  const handleRefresh = () => {
    refetch();
  };

  useEffect(() => {
    setOption(
      (data?.data || []).map((obj) => ({
        ...obj,
        value: obj.code,
        label: obj.item,
      }))
    );
  }, [data]);

  useEffect(() => {
    handleRefresh();
  }, []);

  return option2Trans(option);
};

export default useGetMccCodeOpTrs;
