import { useGetBranchBanksMutation } from 'features/api/commonApi';
import { useEffect, useState } from 'react';
import { option2Trans } from 'ui-kit/consts';
import { IopTrs } from 'ui-kit/type';
import { Ibank } from './useGetBankOpTrs';

export interface IbranchBank extends Ibank {
  id: number;
  branchFinancialInstitutionsName: string;
  swiftCode: string;
}

/** 分行名稱 OpTrs */
const useGetBranchBanksOpTrs = (bankCode: string): IopTrs<IbranchBank> => {
  const [option, setOption] = useState<IbranchBank[]>([]);

  const [getBranchBanks] = useGetBranchBanksMutation();

  const getOption = async () => {
    const response = await getBranchBanks(bankCode).unwrap();
    setOption(
      (response?.data || []).map((obj) => ({
        ...obj,
        value: obj.swiftCode,
        label: obj.branchFinancialInstitutionsName,
      })),
    );
  };

  useEffect(() => {
    if (!bankCode) setOption([]);
    else getOption();
  }, [bankCode]);

  return option2Trans(option);
};

export default useGetBranchBanksOpTrs;
