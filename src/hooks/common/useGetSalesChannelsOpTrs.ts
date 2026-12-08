import { useGetSalesChannelsQuery } from "features/api/commonApi";
import { useEffect, useState } from "react";
import { option2Trans } from "ui-kit/consts";
import { Ioption, IopTrs } from "ui-kit/type";

export interface IgetSalesChannels extends Ioption {
  /** 銷售通路Index */
  id: string;
  /** 銷售通路value */
  value: string;
  /** 銷售通路名稱 */
  label: string;
}

/** 銷售通路 OpTrs */
const useGetSalesChannelsOpTrs = (
  taxIdNumber: string
): IopTrs<IgetSalesChannels> => {
  const [option, setOption] = useState<IgetSalesChannels[]>([]);

  const { data, refetch } = useGetSalesChannelsQuery(taxIdNumber);

  // 手動重新調用 API
  const handleRefresh = () => {
    refetch();
  };

  useEffect(() => {
    setOption(
      (data?.data || []).map((obj) => ({
        ...obj,
        value: String(obj.value),
        label: obj.label,
      }))
    );
  }, [data]);

  useEffect(() => {
    handleRefresh();
  }, []);

  return option2Trans(option);
};

export default useGetSalesChannelsOpTrs;
