import { format, subDays } from "date-fns";

export interface MockResponse<T = unknown> {
  status: number;
  msg: string;
  data: T;
}

/** 與原後端相同的回應格式 { status, msg, data }，status 0 為成功 */
export const ok = <T>(data: T, msg = ""): MockResponse<T> => ({
  status: 0,
  msg,
  data,
});
export const fail = (msg: string): MockResponse<null> => ({
  status: 1,
  msg,
  data: null,
});

/** 業務驗證錯誤：handler 內 throw，回傳 status 1 + msg */
export class WarningError extends Error {}
/** 未登入：回 HTTP 401，讓原本的攔截器導回登入頁 */
export class UnauthorizedError extends Error {}

/** 檔案下載回應 */
export class FileResult {
  constructor(
    public fileName: string,
    public content: string,
    public contentType = "text/csv;charset=utf-8"
  ) {}
}

/** 模擬後端的伺服器分頁（page 從 0 開始） */
export const toPage = <T>(list: T[], page = 0, pageSize = 10) => {
  const size = Number(pageSize) || 10;
  const totalCount = list.length;
  const totalPage = Math.max(1, Math.ceil(totalCount / size));
  const current = Math.min(Math.max(0, Number(page) || 0), totalPage - 1);
  return {
    page: current,
    pageSize: size,
    totalCount,
    totalPage,
    resultList: list.slice(current * size, current * size + size),
  };
};

export const fmtDateTime = (d: Date) => format(d, "yyyy/MM/dd HH:mm:ss");
export const fmtDate = (d: Date) => format(d, "yyyy/MM/dd");
export const daysAgo = (n: number, h = 10, m = 0) => {
  const d = subDays(new Date(), n);
  d.setHours(h, m, 0, 0);
  return d;
};

/** 解析 "yyyy/MM/dd HH:mm" 或 "yyyy-MM-dd..." 字串，失敗回 null */
export const parseDate = (s?: string | null) => {
  if (!s) return null;
  const d = new Date(String(s).replace(/-/g, "/"));
  return Number.isNaN(d.getTime()) ? null : d;
};

/** 可重現的亂數（讓每次重置的 seed 資料一致） */
export const seeded = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

export const pick = <T>(rand: () => number, arr: T[]) =>
  arr[Math.floor(rand() * arr.length)];

export const toCsv = (rows: (string | number)[][]) =>
  "﻿" +
  rows
    .map((r) =>
      r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(",")
    )
    .join("\r\n");
