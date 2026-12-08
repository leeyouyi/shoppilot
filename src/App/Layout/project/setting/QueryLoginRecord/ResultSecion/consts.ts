import { TableProps } from "components/Table/type";
import { EnumDetail, Idetail } from "../init";

const columns: TableProps<Idetail>["columns"] = [
  {
    field: EnumDetail.id,
    title: "項次",
  },
  {
    field: EnumDetail.loginTime,
    title: "登入時間",
  },
  { field: EnumDetail.device, title: "登入裝置" },
  { field: EnumDetail.ip, title: "ip位置" },
  { field: EnumDetail.loginStatus, title: "狀態" },
  { field: EnumDetail.memberId, title: "商店代號" },
  { field: EnumDetail.userId, title: "使用者代號" },
];

export default columns;
