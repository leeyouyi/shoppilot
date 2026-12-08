import addTreeOrderTitle from 'components/Tree/consts';
import { NodeModel } from 'components/Tree/type';

/** 標題 - 樹狀資料 */
const menuTreeTitle = <T>(data: NodeModel<T>[]) =>
  addTreeOrderTitle(data, 'functionName', 'menuOrder');

export default menuTreeTitle;
