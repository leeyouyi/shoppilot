import { ItableColumn } from "components/Table/type";
import { EnumQryOrdersReturnCancelReqDetailResultList } from "features/api/transactionApi/type";

export const columns: ItableColumn[] = [
  { field: "itemNo", title: "項次" },
  { field: "selected", title: "" },
  {
    field: EnumQryOrdersReturnCancelReqDetailResultList.orderNo,
    title: "訂單編號",
  },

  {
    field: EnumQryOrdersReturnCancelReqDetailResultList.tradeTime,
    title: "訂單建立時間",
  },
  {
    field: EnumQryOrdersReturnCancelReqDetailResultList.amount,
    title: "原訂單金額",
  },
  {
    field: EnumQryOrdersReturnCancelReqDetailResultList.returnedAmount,
    title: "(已退貨/可退貨)金額",
  },
  {
    field: EnumQryOrdersReturnCancelReqDetailResultList.merchantOrderNo,
    title: "商店訂單編號",
  },
  { field: EnumQryOrdersReturnCancelReqDetailResultList.remark, title: "備註" },
  {
    field: EnumQryOrdersReturnCancelReqDetailResultList.processStatusName,
    title: "處理狀態",
  },
  { field: "func", title: "功能" },
];
export default columns;

export const ReturnQuerySuccessMessage = [
  "退貨申請成功",
  "退貨流程約七個工作天完成,如遇例假日將順延。",
];
