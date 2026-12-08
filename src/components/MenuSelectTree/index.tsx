import { Dispatch, SetStateAction, useEffect, useRef } from "react";
import Tree, { TreeProps } from "components/Tree";
import {
  getAllChild,
  getTreeSameParentAllItem,
  onTreeDrop,
} from "components/Tree/consts";
import { TreeMethods } from "@minoru/react-dnd-treeview";
import DivSX from "ui-kit/@emotion/DivSX";
import { NodeModel } from "components/Tree/type";
import Checkbox from "ui-kit/Checkbox";
import { TreeNodeProps } from "components/Tree/TreeNode";
import { Iobject } from "ui-kit/type";
import { Itree } from "./type";
import menuTreeTitle from "./consts";

interface MenuSelectTreeProps<T extends Itree>
  extends Omit<TreeProps<T>, "tree"> {
  // 刷新資料
  isDisabled?: boolean;
  _treeData: [NodeModel<T>[], Dispatch<SetStateAction<NodeModel<T>[]>>];
  treeRef?: React.RefObject<TreeMethods>;
  /** 標題欄位 */
  titleField?: string;
  /** 排序欄位 */
  orderField?: string;
}

/** 選單 Tree with Checkbox */
const MenuSelectTree = <T extends Itree>(props: MenuSelectTreeProps<T>) => {
  const {
    treeRef: treeRefProp,
    isDisabled = false,
    _treeData: [treeData, setTreeData],
    // for tree
    onDrop,
    onNodeClick,
    canDrag,
    titleField = "functionName",
    orderField = "menuOrder",
    ...other
  } = props;
  const localTreeRef = useRef<TreeMethods>(null);
  const treeRef = treeRefProp ?? localTreeRef;

  const nodeRef = useRef<Iobject<HTMLInputElement | null>>({});

  useEffect(() => {
    treeRef.current?.openAll();
  }, []);

  const renderNodeStart = (nodeProps: TreeNodeProps<T>) => {
    const {
      node: { id, data, parent, droppable },
    } = nodeProps;

    return (
      <Checkbox
        ref={(ref) => {
          nodeRef.current[id] = ref;
        }}
        disabled={isDisabled || data.isDisabled}
        name={id}
        checked={data.isSelected}
        // 避免觸發外層的 buttonClick
        onClick={(e) => {
          e.stopPropagation();
        }}
        onChange={(e) => {
          const { checked } = e.target;
          if (droppable) {
            // 母項目時，自己 + 所有的 child => 一起變更 checked
            /** 自己 + 所有的 child */
            const filterNode = [
              nodeProps.node,
              ...getAllChild(nodeProps.node, treeData),
            ];
            setTreeData((prev) =>
              prev.map((obj) =>
                filterNode.some((obj2) => obj2.id === obj.id)
                  ? {
                      ...obj,
                      data: {
                        ...obj.data,
                        isSelected: checked,
                      },
                    }
                  : obj
              )
            );
          } else if (!droppable)
            if (checked) {
              /**
               * 子項目時，
               * 1. checked: true, 母項目也要 checked: true
               * 2. checked: false
               *      ? { 同母項目下(母+子)項目都為 false 時，母項目也 checked: false }
               *      : { 只更改自已的 checked }
               */
              const changeId = [parent, id];
              setTreeData((prev) =>
                prev.map((obj) =>
                  changeId.some((obj2) => obj2 === obj.id)
                    ? {
                        ...obj,
                        data: {
                          ...obj.data,
                          isSelected: checked,
                        },
                      }
                    : obj
                )
              );
            } else {
              /** 同父層下 isSelected 且不為自己 的 node */
              const sameParentIsSelect = getTreeSameParentAllItem(
                nodeProps.node,
                treeData
              ).filter((obj) => obj.data.isSelected && obj.id !== id);

              /** 需 change 的 id */
              let changeId = [id];
              if (sameParentIsSelect.length === 0)
                changeId = [...changeId, parent];
              setTreeData((prev) =>
                prev.map((obj) =>
                  changeId.some((obj2) => obj2 === obj.id)
                    ? {
                        ...obj,
                        data: {
                          ...obj.data,
                          isSelected: checked,
                        },
                      }
                    : obj
                )
              );
            }
        }}
      />
    );
  };

  const handleNodeClick = (node: NodeModel<T>) => () => {
    // 連動點擊 checkbox
    nodeRef.current[node.id]?.click();
  };

  return (
    <Tree
      treeRef={treeRef}
      tree={menuTreeTitle(treeData)}
      onDrop={onTreeDrop(setTreeData, titleField, orderField)}
      toolbar={<DivSX sx={{ width: 150 }} />}
      nodeProps={{ startAdornment: renderNodeStart }}
      canDrag={() => false}
      onNodeClick={handleNodeClick}
      {...other}
    />
  );
};
export default MenuSelectTree;
