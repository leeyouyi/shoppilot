import { useEffect, useState } from 'react';
import { NodeModel } from 'components/Tree/type';
import useNotify from 'utils/useNotify';
import { ImenuTree } from 'features/api/merchantApi/type';
import { useGetMenuTreeMutation } from 'features/api/merchantApi';
import menuTreeTitle from 'components/MenuSelectTree/consts';

/** A19功能選單維護_樹狀資料 */
const useGetMenuTree = (): NodeModel<ImenuTree>[] => {
  const { apiNotify } = useNotify();

  const [treeData, setTreeData] = useState<NodeModel<ImenuTree>[]>([]);

  const [getMenuTreeMutation] = useGetMenuTreeMutation();
  const init = async () => {
    const response = await getMenuTreeMutation().unwrap();
    const { data, status } = response;
    if (status === 0) {
      setTreeData(menuTreeTitle(data));
    } else {
      apiNotify(response);
      setTreeData([]);
    }
  };

  useEffect(() => {
    init();
  }, []);

  return treeData;
};

export default useGetMenuTree;
