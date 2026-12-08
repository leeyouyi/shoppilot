import type { AxiosAdapter, AxiosRequestConfig, AxiosResponse } from "axios";
import { AxiosError } from "axios";
import { HOST_API } from "config";
import { dispatch } from "./router";
import { persistDb } from "./db";
import "./handlers";
import { FileResult } from "./utils";

/** 模擬網路延遲（毫秒） */
const LATENCY = 250;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const splitUrl = (raw: string) => {
  const url = new URL(raw, "http://mock.local");
  let path = url.pathname;
  const base = new URL(HOST_API, "http://mock.local").pathname;
  if (path.toLowerCase().startsWith(base.toLowerCase())) path = path.slice(base.length);
  const query: Record<string, string> = {};
  url.searchParams.forEach((v, k) => (query[k] = v));
  return { path: path || "/", query };
};

const formDataToObject = (fd: FormData) => {
  const obj: Record<string, unknown> = {};
  fd.forEach((v, k) => {
    obj[k] = v instanceof File ? { name: v.name, size: v.size } : v;
  });
  return obj;
};

const parseText = (text: string) => {
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

const toHttp = (raw: string, method: string, body: unknown, extraQuery = {}) => {
  const { path, query } = splitUrl(raw);
  return dispatch(method, path, { ...query, ...extraQuery }, body, persistDb);
};

/** RTK Query fetchBaseQuery 的 fetchFn */
export const mockFetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const req = input instanceof Request ? input : new Request(input, init);
  let body: unknown = null;
  const type = req.headers.get("content-type") || "";
  if (req.method !== "GET" && req.method !== "HEAD") {
    body = type.includes("multipart/form-data")
      ? formDataToObject(await req.clone().formData())
      : parseText(await req.clone().text());
  }
  await sleep(LATENCY);
  const { httpStatus, payload } = toHttp(req.url, req.method, body);
  if (payload instanceof FileResult) {
    return new Response(new Blob([payload.content], { type: payload.contentType }), {
      status: 200,
      headers: {
        "Content-Type": payload.contentType,
        "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(payload.fileName)}`,
      },
    });
  }
  return new Response(JSON.stringify(payload), {
    status: httpStatus,
    headers: { "Content-Type": "application/json" },
  });
};

/** Axios adapter：useAxios 的 instance 使用 */
export const mockAdapter: AxiosAdapter = async (config: AxiosRequestConfig) => {
  const method = (config.method || "get").toUpperCase();
  let body: unknown = config.data ?? null;
  if (body instanceof FormData) body = formDataToObject(body);
  else if (typeof body === "string") body = parseText(body);
  const params: Record<string, string> = {};
  Object.entries(config.params || {}).forEach(([k, v]) => (params[k] = String(v ?? "")));
  const url = `${config.baseURL || ""}${config.url || ""}`;

  await sleep(LATENCY);
  const { httpStatus, payload } = toHttp(url, method, body, params);
  const data =
    payload instanceof FileResult
      ? new Blob([payload.content], { type: payload.contentType })
      : payload;
  const response: AxiosResponse = {
    data,
    status: httpStatus,
    statusText: String(httpStatus),
    headers:
      payload instanceof FileResult
        ? { "content-disposition": `attachment; filename*=UTF-8''${encodeURIComponent(payload.fileName)}` }
        : {},
    config,
  };
  if (httpStatus >= 400) {
    throw new AxiosError(`Request failed with status code ${httpStatus}`, String(httpStatus), config, null, response);
  }
  return response;
};
