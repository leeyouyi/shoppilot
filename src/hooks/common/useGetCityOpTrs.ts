import { useGetCityQuery } from "features/api/commonApi";
import { useEffect, useState } from "react";
import { option2Trans } from "ui-kit/consts";
import { Ioption, IopTrs } from "ui-kit/type";

export interface Icity extends Ioption {
  cityCodeId: string;
  cityName: string;
  code: string;
}

/** 縣市 OpTrs */
const useGetCityOpTrs = (): IopTrs<Icity> => {
  const [option, setOption] = useState<Icity[]>([]);

  const { data, refetch } = useGetCityQuery();

  // 手動重新調用 API
  const handleRefresh = () => {
    refetch();
  };

  useEffect(() => {
    setOption(
      (data?.data || []).map((obj) => ({
        ...obj,
        value: obj.code,
        label: obj.cityName,
      }))
    );
  }, [data]);

  useEffect(() => {
    handleRefresh();
  }, []);

  return option2Trans(option);
};

export default useGetCityOpTrs;
