import { useGetBanksQuery } from "features/api/commonApi";
import { useEffect, useState } from "react";
import { option2Trans } from "ui-kit/consts";
import { Ioption, IopTrs } from "ui-kit/type";

export interface Ibank extends Ioption {
  bankCode: string;
  bankName: string;
}

/** 銀行名稱 OpTrs */
const useGetBankOpTrs = (): IopTrs<Ibank> => {
  const [option, setOption] = useState<Ibank[]>([]);

  const { data, refetch } = useGetBanksQuery();

  // 手動重新調用 API
  const handleRefresh = () => {
    refetch();
  };

  useEffect(() => {
    setOption(
      (data?.data || []).map((obj) => ({
        ...obj,
        value: obj.bankCode,
        label: `(${obj.bankCode})${obj.bankName}`,
      }))
    );
  }, [data]);

  useEffect(() => {
    handleRefresh();
  }, []);

  return option2Trans(option);
};

export default useGetBankOpTrs;
