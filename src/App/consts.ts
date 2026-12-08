export interface ImenuData {
  text: string;
  url: string;
  icon: string;
  open: boolean;
  children?: ImenuData[];
}

/** 路由路徑（HashRouter 下為 #/app/<path>） */
export enum EnumRouter {
  登入 = "login",

  首頁 = "Dashboard",
  訊息公告 = "System/Announcement",

  /** 商店資訊 */
  基本資料 = "Store/Profile",

  /** 訂單管理 */
  訂單查詢 = "Order/Query",
  退貨申請 = "Order/Return",

  /** 營收對帳 */
  對帳明細查詢 = "Finance/Statement",

  /** 管理設定 */
  登入密碼設定 = "Setting/ResetPassword",
  登入資訊 = "Setting/LoginRecord",
  預設選單權限 = "Setting/AuthSetting",
  人員權限設定 = "Setting/UserSetting",

  /** 作品集說明 */
  元件展示 = "Portfolio/Components",
  關於專案 = "Portfolio/About",
}
