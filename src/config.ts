/** 產品名稱（虛構） */
export const APP_NAME = "ShopPilot";
export const APP_FULL_NAME = "ShopPilot 商家後台";
/** Layout 根路徑（HashRouter：#/app/...） */
export const APP_PATH = "/app/";
export const HOME_PATH = "";
export const HOST_API = `${import.meta.env.VITE_API_URL}/v1`;
export const REAVT_PROXY = import.meta.env.VITE_API_URL;
/** 是否使用瀏覽器內的 mock 後端（GitHub Pages 版固定為 true） */
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === "true";
/** Demo 帳號（登入頁預填） */
export const DEMO_ACCOUNT = {
  taxIdNumber: "90000001",
  memberId: "SP-0001",
  userId: "demo",
  securePwd: "demo1234",
};
/** 原始碼連結（請改成自己的 GitHub repo） */
export const SOURCE_URL = "https://github.com/your-account/shoppilot-admin-demo";
