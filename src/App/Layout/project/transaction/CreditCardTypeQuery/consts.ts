import { TableProps } from "components/Table/type";
import {
  EnumGetOrderList,
  EnumQueryCreditCardTypeOrders,
  IgetOrderList,
} from "features/api/transactionApi/type";
import { FieldPath } from "react-hook-form";
import { MasterForm } from "./type";

export const nameMaster = (
  field: EnumQueryCreditCardTypeOrders
): FieldPath<MasterForm> => `master.${field}`;

export const columns: TableProps<IgetOrderList>["columns"] = [
  {
    field: EnumGetOrderList.id,
    title: "項次",
  },
  { field: EnumGetOrderList.orderNo, title: "平台訂單編號" },
  { field: EnumGetOrderList.ordersDesc, title: "訂購商品" },
  { field: EnumGetOrderList.serviceItemName, title: "付款方式" },
  { field: EnumGetOrderList.orderCreateDate, title: "下單時間" },
  { field: EnumGetOrderList.amount, title: "訂單金額" },
  { field: EnumGetOrderList.refundAmount, title: "累計退款金額" },
  { field: EnumGetOrderList.statusName, title: "訂單狀態" },
  { field: EnumGetOrderList.salesChannel, title: "銷售通路" },
  { field: "func", title: "明細" },
];
