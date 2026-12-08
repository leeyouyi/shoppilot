import { useEffect, useState } from 'react';
import useNotify from 'utils/useNotify';
import useAxios from 'axios/useAxios';
import { MethodEnum } from 'axios/type';
import EapiUrl from 'axios/EapiUrl';
import { option2Trans } from 'ui-kit/consts';
import { Ioption, IopTrs } from 'ui-kit/type';

// #region 取得此統編下所有的商店代號

export interface IallMemberIds {
  /** 統一編號 */
  taxIdNumber: string;
  /** 商店代號列表 */
  memberIds: string[];
}

export const initData: IallMemberIds = {
  taxIdNumber: '',
  memberIds: [],
};
// #endregion 取得此統編下所有的商店代號

/** 取得此統編下所有的商店代號 */
const useAllMemberIds = (taxIdNumber: string): IopTrs => {
  const { doAxios } = useAxios();
  const { apiNotify } = useNotify();

  const [option, setOption] = useState<Ioption[]>([]);

  const init = async () => {
    if (!taxIdNumber) {
      setOption([]);
      return;
    }

    const response = await doAxios<{ taxIdNumber: string }, IallMemberIds>(
      MethodEnum.get,
      `${EapiUrl.E42}/${taxIdNumber}`,
    );

    const { apiSuccess, data } = apiNotify(response?.data, false);
    if (apiSuccess) {
      setOption(
        data.memberIds.map((memberId) => ({
          label: memberId,
          value: memberId,
        })),
      );
    }
  };

  useEffect(() => {
    init();
  }, [taxIdNumber]);

  return option2Trans(option);
};

export default useAllMemberIds;
