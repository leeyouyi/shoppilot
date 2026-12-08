import { TableProps } from 'components/Table/type';
import { Edetail, Idetail } from '../../type';

const columns: TableProps<Idetail>['columns'] = [
  { field: Edetail.itemNumber, title: '序號' },
  { field: Edetail.role, title: '角色名稱' },
  { field: 'func', title: '選單設定' },
];

export default columns;
