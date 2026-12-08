import { TableProps } from "components/Table/type";
import { Edetail, Idetail } from "../../type";

const getColumns = (isPowerAdmin: boolean): TableProps<Idetail>["columns"] => [
  { field: Edetail.memberId, title: "商店代號" },
  { field: Edetail.userId, title: "使用者代號" },
  { field: Edetail.authRole, title: "角色權限" },
  { field: Edetail.authStatus, title: "權限狀態" },
  // { field: Edetail.updateDate, title: '更新日期' },
  { field: "func", title: "功能設定" },
  { show: isPowerAdmin, field: "func2", title: "權限設定" },
];

export default getColumns;
