import { ReactNode, RefObject, useRef, useState } from "react";
import {
  DndProvider,
  DragLayerMonitorProps,
  DropOptions,
  getBackendOptions,
  MultiBackend,
  NodeModel as ReactDndNodeModel,
  Tree as ReactDndTree,
  TreeMethods,
  TreeProps as ReactDndTreeProps,
} from "@minoru/react-dnd-treeview";
import { CSSObject } from "@emotion/react";
import { css } from "@emotion/css";
import { classCombine } from "ui-kit/consts";
import DivSX, { DivSXProps } from "ui-kit/@emotion/DivSX";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import { Iobject } from "ui-kit/type";
import styled from "@emotion/styled";
import DragPreviewSingle from "./DragPreviewSingle";
import TreeNode, { TreeNodeProps } from "./TreeNode";
import { NodeModel } from "./type";

const StyledDivSx = styled(DivSX)({
  display: "flex",
  ".btn": {
    minWidth: "80px",
    margin: "0 5px",
  },
});

export interface TreeProps<T>
  extends Omit<ReactDndTreeProps<T>, "rootId" | "render" | "onDrop"> {
  /** 樹狀圖預設開啟 (供展開/關閉按鈕使用) */
  defaultOpen?: boolean;
  /** 控制 closeAll/openAll 使用，詳見官方文件 */
  treeRef?: RefObject<TreeMethods>;
  /** 每個 node 的 buttonRef */
  nodeBtnRef?: RefObject<Iobject<HTMLButtonElement>>;
  rootId?: ReactDndTreeProps<T>["rootId"];
  onNodeClick?: (node: NodeModel<T>) => (e: React.MouseEvent) => void;
  render?: ReactDndTreeProps<T>["render"];
  // onDrop?: ReactDndTreeProps<T>['onDrop'];
  onDrop?: (tree: NodeModel<T>[], options: DropOptions<T>) => void;
  /** style of root */
  rootStyle?: CSSObject;
  /** style of 拖曳目標 */
  dropTargetStyle?: CSSObject;
  /** TreeNodeProps 可以於 startAdornment 設定 icon 或 checkbox */
  nodeProps?: Omit<
    TreeNodeProps<T>,
    "node" | "depth" | "isOpen" | "onToggle" | "btnRef"
  >;
  /** toolbar props */
  toolbarRootProps?: DivSXProps;
  /** toolbar */
  toolbar?: ReactNode;
}

const Tree = <T,>(props: TreeProps<T>) => {
  const {
    defaultOpen = true,
    treeRef: treeRefProp,
    nodeBtnRef,
    rootId = "root",
    // droppable: true 時，會在在前面 (不與子項目排序)
    insertDroppableFirst = true,
    // 自動排序
    sort = true,
    // 必須留點 padding，才能拖曳到最表層
    rootStyle = { padding: "10px 0" },
    dropTargetStyle = { boxShadow: "0 0 0 1px #1967d2 inset" },
    classes,
    nodeProps,
    onNodeClick,
    // 每筆資料的 element
    render = (node: ReactDndNodeModel<T>, { depth, isOpen, onToggle }) => (
      <TreeNode
        btnRef={(ref: HTMLButtonElement) => {
          if (nodeBtnRef?.current) nodeBtnRef.current[String(node.id)] = ref;
        }}
        node={node as NodeModel<T>}
        depth={depth}
        isOpen={isOpen}
        onToggle={onToggle}
        onClick={onNodeClick}
        {...nodeProps}
      />
    ),
    // 拖曳時的預覽 element
    dragPreviewRender = (monitorProps: DragLayerMonitorProps<T>) => (
      <DragPreviewSingle monitorProps={monitorProps} />
    ),
    onDrop = () => {},
    toolbarRootProps,
    toolbar,
    ...other
  } = props;
  const localTreeRef = useRef<TreeMethods>(null);
  const treeRef = treeRefProp ?? localTreeRef;

  const [toggleOpen, setToggleOpen] = useState(defaultOpen);

  return (
    <>
      <StyledDivSx {...toolbarRootProps}>
        <DivSX className="custom-toolbar">{toolbar}</DivSX>
        <DivSX className="open-close-btn" sx={{ marginLeft: "100px" }}>
          <Button
            variant={ButtonVariantEnum.light}
            onClick={() => {
              if (toggleOpen) {
                setToggleOpen(false);
                treeRef.current?.closeAll();
              } else {
                setToggleOpen(true);
                treeRef.current?.openAll();
              }
            }}
          >
            展開/關閉
          </Button>
        </DivSX>
      </StyledDivSx>
      <DndProvider backend={MultiBackend} options={getBackendOptions()}>
        <ReactDndTree
          ref={treeRef}
          classes={{
            root: classCombine("tree-root", css(rootStyle)),
            dropTarget: css(dropTargetStyle),
            ...classes,
          }}
          {...{
            rootId,
            insertDroppableFirst,
            sort,
            render,
            dragPreviewRender,
            onDrop: onDrop as ReactDndTreeProps<T>["onDrop"],
            ...other,
          }}
        />
      </DndProvider>
    </>
  );
};

export default Tree;
