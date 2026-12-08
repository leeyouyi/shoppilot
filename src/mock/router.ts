import { FileResult, MockResponse, UnauthorizedError, WarningError, fail } from "./utils";

export interface MockRequest {
  method: string;
  path: string;
  params: Record<string, string>;
  query: Record<string, string>;
  body: any; // eslint-disable-line @typescript-eslint/no-explicit-any
}
type Handler = (req: MockRequest) => MockResponse | FileResult;

const table: { method: string; re: RegExp; keys: string[]; handler: Handler }[] = [];

/** 註冊路由；`/:param` 轉成正規式。具體路徑需先於 `/:id` 註冊 */
export const on = (method: string, path: string, handler: Handler) => {
  const keys: string[] = [];
  const re = new RegExp(
    `^${path.replace(/\/:([A-Za-z]+)/g, (_, k) => {
      keys.push(k);
      return "/([^/]+)";
    })}$`,
    "i"
  );
  table.push({ method: method.toUpperCase(), re, keys, handler });
};

export interface MockResult {
  httpStatus: number;
  payload: MockResponse | FileResult;
}

export const dispatch = (
  method: string,
  path: string,
  query: Record<string, string>,
  body: unknown,
  afterWrite: () => void
): MockResult => {
  const m = method.toUpperCase();
  for (const r of table) {
    if (r.method !== m) continue;
    const match = path.match(r.re);
    if (!match) continue;
    const params: Record<string, string> = {};
    r.keys.forEach((k, i) => (params[k] = decodeURIComponent(match[i + 1])));
    try {
      const payload = r.handler({ method: m, path, params, query, body });
      if (m !== "GET") afterWrite();
      return { httpStatus: 200, payload };
    } catch (e) {
      if (e instanceof UnauthorizedError) {
        return { httpStatus: 401, payload: fail(e.message) };
      }
      if (e instanceof WarningError) {
        return { httpStatus: 200, payload: fail(e.message) };
      }
      console.error("[mock]", e);
      return { httpStatus: 500, payload: fail("模擬後端發生錯誤") };
    }
  }
  return {
    httpStatus: 200,
    payload: fail(`Demo 版尚未提供此功能（${m} ${path}）`),
  };
};
