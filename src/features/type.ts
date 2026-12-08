export interface Iresponse<T> {
  status: number;
  msg: string;
  data: T;
}

export interface QueryDetailList<T> {
  detailList: IserverRenderList<T>;
}

export interface IserverRenderList<T> {
  page: number; // 頁碼
  pageSize: number; // 每頁筆數
  totalCount: number; // 總筆數
  totalPage: number; // 總頁數
  resultList: T[];
}
