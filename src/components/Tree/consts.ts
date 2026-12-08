import { DropOptions } from '@minoru/react-dnd-treeview';
import { Dispatch, SetStateAction } from 'react';
import { isBoolean, isUndefined, zeroFirst } from 'ui-kit/consts';
import { Iobject } from 'ui-kit/type';
import { NodeModel } from './type';

export const treeTitle = <T>(
  node: NodeModel<T>,
  titleField: string,
  orderField: string,
  sliceNum: number,
  deleteField?: string,
): string => {
  const nodeType = node as unknown as NodeModel<Iobject<string>>;
  return (
    `${
      isUndefined(nodeType.data?.[orderField])
        ? ''
        : `${zeroFirst(
            parseFloat(nodeType.data?.[orderField] || '') || 0,
            sliceNum,
          )}. `
    }${nodeType.data?.[titleField] || '(無標題)'}` +
    `${
      /**
       * 1. 有定義欄位名稱
       * 2. value 為 boolean
       * 3. value 為 true
       *   */
      deleteField &&
      isBoolean(nodeType.data[deleteField]) &&
      nodeType.data[deleteField]
        ? ' (已刪除)'
        : ''
    }`
  );
};

/** <Tree /> 預設以 text 進行文字排序，故將順序 order 加在 title 之前組成 text 欄位 */
const addTreeOrderTitle = <T>(
  treeData: NodeModel<T>[],
  titleField: string,
  orderField: string,
  deleteField?: string,
): NodeModel<T>[] => {
  const orderList = treeData.map((node) => {
    let order = '';
    if (node.data) {
      const nodeType = node as unknown as NodeModel<Iobject<string>>;
      order = nodeType.data?.[orderField] || '';
    }
    return parseFloat(order);
  });
  // 決定要用幾位數字
  const sliceNum = -String(Math.max(...orderList)).split('').length;
  return treeData.map((node) => ({
    ...node,
    text: treeTitle(node, titleField, orderField, sliceNum, deleteField),
  }));
};

// const renderNodeStart = (nodeProps: TreeNodeProps<T>) => {
//   const {
//     node: { id, droppable, data },
//   } = nodeProps;
//   return (
//     <Checkbox
//       name={data[EnumMenuTree.functionId]}
//       checked={data[EnumMenuTree.checked]}
//       // 避免觸發外層的 buttonClick
//       onClick={(e) => e.stopPropagation()}
//       onChange={(e) => {
//         e.preventDefault();
//         setTreeData(
//           treeData.map((obj) =>
//             obj.id === id
//               ? {
//                   ...obj,
//                   data: {
//                     ...obj.data,
//                     [EnumMenuTree.checked]: e.target.checked,
//                   },
//                 }
//               : obj,
//           ),
//         );
//       }}
//     />
//   );
// };

// #region event
/** 共用 onDrop 函式 */
export const onTreeDrop =
  <T>(
    setTreeData: Dispatch<SetStateAction<NodeModel<T>[]>>,
    titleField: string,
    orderField: string,
  ) =>
  (newTreeTemp: NodeModel<T>[], options: DropOptions<T>) => {
    const { dragSource: dragSourceTemp, dragSourceId, dropTargetId } = options;
    const newTree = newTreeTemp as unknown as NodeModel<Iobject<string>>[];
    const dragSource = dragSourceTemp as unknown as NodeModel<Iobject<string>>;

    // 目標 parent 內同樣 droppable 的資料 (要做 order 排序)
    const filterList = newTree.filter(
      (obj) =>
        obj.parent === dropTargetId &&
        obj.droppable === dragSourceTemp?.droppable &&
        obj.id !== dragSourceId,
    );
    // list 中有相同 order 時，把自己的 order 改為 maxOrder + 1
    if (
      filterList.some(
        (obj) =>
          parseFloat(obj.data[orderField]) ===
          parseFloat(dragSource?.data?.[orderField]),
      )
    ) {
      // 此 parent 下 order 的最大值
      const maxOrder = Math.max(
        ...filterList.map((node) => parseFloat(node.data[orderField])),
      );
      // 所有資料 order 的最大值
      const maxOrderAll = Math.max(
        ...newTree.map((node) => parseFloat(node.data?.[orderField])),
      );
      const sliceNum = -String(maxOrderAll).split('').length;

      setTreeData(
        newTreeTemp.map((node) => {
          // 拖曳的那筆時，修改 [orderField] 為 maxOrder + 1
          if (node.id === dragSourceId) {
            const tempObj = {
              ...node,
              data: { ...node.data, [orderField]: maxOrder + 1 },
            };
            return {
              ...tempObj,
              text: treeTitle(tempObj, titleField, orderField, sliceNum),
            };
          }
          return node;
        }),
      );
    } else {
      setTreeData(newTreeTemp);
    }
    // setDoStore(true);
  };
// #endregion event

// #region filter tree
/** 該 node 下所有母項目與子項目 */
export const getAllChild = <T = unknown>(
  node: NodeModel<T>,
  treeData: NodeModel<T>[],
): NodeModel<T>[] => {
  if (!node.droppable) return [];

  const loopFunction = (nodeTemp: NodeModel<T>, dataArray: NodeModel<T>[]) => {
    const child = treeData.filter((obj) => obj.parent === nodeTemp.id);
    child.forEach((obj) => {
      dataArray.push(obj);
      if (obj.droppable) {
        loopFunction(obj, dataArray);
      }
    });
  };

  const allChild: NodeModel<T>[] = [];
  loopFunction(node, allChild);
  return allChild;
};

/** 同一個父層的(母+子)項目 by node */
export const getTreeSameParentItem = <T>(
  node: NodeModel<T>,
  treeData: NodeModel<T>[],
): NodeModel<T>[] =>
  treeData.filter((obj) => !obj.droppable && obj.parent === node.parent);

/** 同一個父層的子項目 by node */
export const getTreeSameParentAllItem = <T>(
  node: NodeModel<T>,
  treeData: NodeModel<T>[],
): NodeModel<T>[] => treeData.filter((obj) => obj.parent === node.parent);

/** 同一個父層的子項目 by parent */
export const getTreeItemByParentCode = <T>(
  parent: string,
  treeData: NodeModel<T>[],
): NodeModel<T>[] =>
  treeData.filter((obj) => !obj.droppable && obj.parent === parent);

/** 該 node 下所有子項目 */
export const getTreeAllItems = <T extends Record<string, unknown>>(
  nodeTemp: NodeModel<T>,
  dataArray: NodeModel<T>[],
): NodeModel<T>[] =>
  getAllChild(nodeTemp, dataArray).filter((obj) => !obj.droppable);

/** 該 node 下所有子項目 [任一個 checked, 任一個 !checked] */
export const treeItemChecked = <T extends Record<string, unknown>>(
  nodeTemp: NodeModel<T>,
  dataArray: NodeModel<T>[],
  checkedField = 'checked',
): [boolean, boolean] => {
  const itemChild = getTreeAllItems<T>(nodeTemp, dataArray);
  return [
    itemChild.some((obj) => obj.data[checkedField]),
    itemChild.some((obj) => !obj.data[checkedField]),
  ];
};
// #endregion filter tree

export default addTreeOrderTitle;
