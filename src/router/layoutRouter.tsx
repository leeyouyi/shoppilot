import { lazy } from "react";
import { EnumRouter } from "App/consts";
import { HOME_PATH } from "config";

const Dashboard = lazy(async () => await import("App/Layout/Home"));
const Announcement = lazy(
  async () => await import("App/Layout/project/system/Announcement")
);
const MerchantData = lazy(
  async () => await import("App/Layout/project/merchant/MerchantData")
);
const OrderQuery = lazy(
  async () => await import("App/Layout/project/transaction/CreditCardTypeQuery")
);
const ReturnRequest = lazy(
  async () => await import("App/Layout/project/transaction/RefundTransaction")
);
const Statement = lazy(
  async () => await import("App/Layout/project/billing/TransactionResult")
);
const LoginPassword = lazy(
  async () => await import("App/Layout/project/setting/LoginPassword")
);
const QueryLoginRecord = lazy(
  async () => await import("App/Layout/project/setting/QueryLoginRecord")
);
const AuthSetting = lazy(
  async () => await import("App/Layout/project/merchant/AuthSetting")
);
const UserSetting = lazy(
  async () => await import("App/Layout/project/merchant/UserSetting")
);
const ComponentShowcase = lazy(
  async () => await import("App/Layout/portfolio/ComponentShowcase")
);
const About = lazy(async () => await import("App/Layout/portfolio/About"));

interface IrouterData {
  text: string;
  url: string;
  component: JSX.Element;
}

export const layoutRouter: IrouterData[] = [
  { text: "首頁", url: HOME_PATH, component: <Dashboard /> },
  { text: "首頁", url: EnumRouter.首頁, component: <Dashboard /> },
  { text: "訊息公告", url: EnumRouter.訊息公告, component: <Announcement /> },
  { text: "商店資料", url: EnumRouter.基本資料, component: <MerchantData /> },
  { text: "訂單查詢", url: EnumRouter.訂單查詢, component: <OrderQuery /> },
  { text: "退貨申請", url: EnumRouter.退貨申請, component: <ReturnRequest /> },
  { text: "對帳明細查詢", url: EnumRouter.對帳明細查詢, component: <Statement /> },
  { text: "登入密碼設定", url: EnumRouter.登入密碼設定, component: <LoginPassword /> },
  { text: "登入紀錄", url: EnumRouter.登入資訊, component: <QueryLoginRecord /> },
  { text: "預設選單權限", url: EnumRouter.預設選單權限, component: <AuthSetting /> },
  { text: "人員權限設定", url: EnumRouter.人員權限設定, component: <UserSetting /> },
  { text: "共用元件展示", url: EnumRouter.元件展示, component: <ComponentShowcase /> },
  { text: "關於這個專案", url: EnumRouter.關於專案, component: <About /> },
];

export default layoutRouter;
