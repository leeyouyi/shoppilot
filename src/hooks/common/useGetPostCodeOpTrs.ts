import { useGetPostCodeQuery } from "features/api/commonApi";
import { useEffect, useState } from "react";
import { option2Trans } from "ui-kit/consts";
import { Ioption, IopTrs } from "ui-kit/type";

export interface IcityCode extends Ioption {
  /** 縣市 code */
  cityCode: string;
  /** 郵遞區號 */
  mailCode: string;
  /** 郵遞區號 id */
  postCodeId: number;
  /** 鄉鎮市 code */
  townCode: string;
  /** 鄉鎮市 */
  townName: string;
}

/** 鄉鎮市 OpTrs */
const useGetPostCodeOpTrs = (cityCode: string): IopTrs<IcityCode> => {
  const [option, setOption] = useState<IcityCode[]>([]);

  const { data, refetch } = useGetPostCodeQuery(cityCode);

  // 手動重新調用 API
  const handleRefresh = () => {
    refetch();
  };

  useEffect(() => {
    setOption(
      (data?.data || []).map((obj) => ({
        ...obj,
        value: obj.townCode,
        label: obj.townName,
      }))
    );
  }, [data]);

  useEffect(() => {
    handleRefresh();
  }, []);

  return option2Trans(option);
};

export default useGetPostCodeOpTrs;
