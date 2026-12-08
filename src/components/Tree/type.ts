import { NodeModel as ReactDndNodeModel } from '@minoru/react-dnd-treeview';

// enum 造成 react-hook-form setValue 解析錯誤，使用 Object as const 才能正確解析
export const NodeModelEnum = {
  id: 'id',
  parent: 'parent',
  text: 'text',
  droppable: 'droppable',
  data: 'data',
} as const;

export interface NodeModel<T> extends ReactDndNodeModel<T> {
  [NodeModelEnum.id]: string;
  [NodeModelEnum.parent]: string;
  [NodeModelEnum.text]: string;
  [NodeModelEnum.droppable]: boolean;
  [NodeModelEnum.data]: T;
}
