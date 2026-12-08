import { generateRandomString } from "ui-kit/consts";

export const colW = [
  40, 52, 65, 82, 95, 102, 120, 160, 200, 230, 250, 300, 350,
];

export function debounce<Params extends unknown[]>(
  func: (...args: Params) => unknown,
  timeout = 166
): (...args: Params) => void {
  let timer: NodeJS.Timeout;
  return (...args: Params) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, timeout);
  };
}

export const EpageObj = {
  /** 當前頁數 */
  page: "page",
  /** 每頁顯示幾筆 */
  pageSize: "pageSize",
  /** 總筆數 */
  totalCount: "totalCount",
} as const;

export interface IpageObj {
  [EpageObj.page]: number;
  [EpageObj.pageSize]: number;
  [EpageObj.totalCount]: number;
}

/** 第一頁的數字 */
export const FIRST_PAGE = 0;
export const PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100, 500];

export const initPageObj: IpageObj = {
  page: FIRST_PAGE,
  pageSize: PAGE_SIZE,
  totalCount: 0,
};

/** 資料排序 ASC=小到大 DESC=大到小 */
export const sortArrayObject = <T>(
  array: T[],
  key: keyof T,
  order: "asc" | "desc" | null
): T[] => {
  return array.sort((a, b) => {
    const isNumberVal =
      !Number.isNaN(Number(a[key])) && !Number.isNaN(Number(b[key]));

    switch (order) {
      case "asc": {
        if (isNumberVal) {
          return Number(a[key]) > Number(b[key]) ? 1 : -1;
        }
        return a[key] > b[key] ? 1 : -1;
      }

      case "desc": {
        if (isNumberVal) {
          return Number(a[key]) < Number(b[key]) ? 1 : -1;
        }
        return a[key] < b[key] ? 1 : -1;
      }

      default:
        return 0;
    }
  });
};

/** 塞入ID */
export const getDetailId = <T>(
  detail: T[],
  pageObj?: IpageObj
): Array<T & { id: string }> => {
  const randomStr = generateRandomString();
  return detail.map((v, i) => ({
    ...v,
    id: pageObj
      ? randomStr +
        String(pageObj.pageSize * (pageObj[EpageObj.page] - 1) + 1 + i)
      : randomStr + String(1 + i),
  }));
};
