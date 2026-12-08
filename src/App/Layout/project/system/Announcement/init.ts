import { IpageObj } from "components/Table/consts";
import { TableProps } from "components/Table/type";

export enum EnumTab {
  all = "all",
  notice = "notice",
  maintain = "maintain",
}

export const initTabs = [
  {
    activeKey: EnumTab.all,
    title: "全部",
  },
  {
    activeKey: EnumTab.notice,
    title: "通知",
  },
  {
    activeKey: EnumTab.maintain,
    title: "維護",
  },
];

export enum EnumDetail {
  id = "id",
  notifyTime = "notifyTime",
  category = "category",
  categoryName = "categoryName",
  content = "content",
}

export interface Idetail {
  [EnumDetail.id]: string;
  [EnumDetail.notifyTime]: string;
  [EnumDetail.category]: string;
  [EnumDetail.categoryName]: string;
  [EnumDetail.content]: string;
}

export const columns: TableProps<Idetail>["columns"] = [
  { field: EnumDetail.notifyTime, title: "通知時間" },
  { field: EnumDetail.categoryName, title: "訊息分類" },
  {
    field: EnumDetail.content,
    title: "訊息內容",
    tdStyle: { textAlign: "left" },
  },
];

export const useInitDetailAll = (): Idetail[] => [];
export const useInitDetailNotice = (): Idetail[] => [];
export const useInitDetailMaintain = (): Idetail[] => [];

export const initPageObj = {
  page: 0,
  pageSize: 10,
  totalCount: 0,
};

export interface AnnouncementForm {
  allMaster: IpageObj;
  allDetail: Idetail[];
  noticeMaster: IpageObj;
  noticeDetail: Idetail[];
  maintainMaster: IpageObj;
  maintainDetail: Idetail[];
}
