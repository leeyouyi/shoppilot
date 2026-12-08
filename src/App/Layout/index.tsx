import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import layoutRouter from "router/layoutRouter";
import useGetUserInfo from "hooks/merchant/useGetUserInfo";
import { classCombine } from "ui-kit/consts";
import { HOME_PATH } from "config";
import Menu from "./components/Menu";
import Header from "./components/Header";
import NotifyChangePassword from "./components/NotifyChangePassword";

/** 登入後的版面：側邊選單 + 頂部列 + 內容 */
const Layout = () => {
  // 以 session 取得 userInfo（未登入會導回登入頁）
  useGetUserInfo();
  const { pathname } = useLocation();

  /** 桌機：側邊選單收合 */
  const [collapsed, setCollapsed] = useState(false);
  /** 手機：側邊選單開關 */
  const [mobileOpen, setMobileOpen] = useState(false);

  // 換頁時關閉手機版選單、回到頂端
  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div
      className={classCombine(
        "app-shell",
        collapsed && "is-collapsed",
        mobileOpen && "is-mobile-open"
      )}
    >
      <NotifyChangePassword />
      <Menu collapsed={collapsed} onToggleCollapse={() => setCollapsed((v) => !v)} />
      <button
        type="button"
        className="app-backdrop"
        aria-label="關閉選單"
        onClick={() => setMobileOpen(false)}
      />
      <div className="app-main">
        <Header onOpenMenu={() => setMobileOpen(true)} />
        <main className="app-content" id="right-content">
          <Routes>
            {layoutRouter.map((v) => (
              <Route key={v.url} path={`${v.url}`} element={v.component} />
            ))}
            <Route path="*" element={<Navigate to={HOME_PATH} />} />
          </Routes>
        </main>
        <footer className="app-footer">
          ShopPilot 商家後台為作品集 Demo，品牌、商店與訂單資料皆為虛構。
        </footer>
      </div>
    </div>
  );
};

export default Layout;
