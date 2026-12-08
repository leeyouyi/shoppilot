import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useGetUserMenuDetailMutation } from "features/api/merchantApi";
import { APP_FULL_NAME, APP_PATH, HOME_PATH } from "config";
import { useAppSelector } from "store/hooks";
import { selectResetUserInfoKey } from "features/common/commonSlice";
import { classCombine } from "ui-kit/consts";

interface MenuGroup {
  text: string;
  icon: string;
  children: { text: string; url: string }[];
}

interface MenuProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

/** 側邊選單：資料來自 GetMenuTree API（依使用者權限） */
const Menu = ({ collapsed, onToggleCollapse }: MenuProps): JSX.Element => {
  const resetUserInfoKey = useAppSelector(selectResetUserInfoKey);
  const [getUserMenuDetailMutation] = useGetUserMenuDetailMutation();
  const [menuData, setMenuData] = useState<MenuGroup[]>([]);
  const [openIdx, setOpenIdx] = useState<number[]>([]);
  const { pathname } = useLocation();

  const getMenuData = async () => {
    const response = await getUserMenuDetailMutation().unwrap();
    if (response.status !== 0) return;
    setMenuData(
      response.data.map((item) => ({
        text: item.functionName,
        icon: item.iconName || "icon-list",
        children: item.subFunctionProperty.map((el) => ({
          text: el.subFunctionName,
          url: el.subFunctionPath,
        })),
      }))
    );
  };

  useEffect(() => {
    getMenuData();
  }, [resetUserInfoKey]);

  // 自動展開目前頁面所在的群組
  useEffect(() => {
    const idx = menuData.findIndex((g) =>
      g.children.some((c) => pathname === APP_PATH + c.url)
    );
    const target = idx >= 0 ? idx : 0;
    if (menuData.length) setOpenIdx((prev) => (prev.includes(target) ? prev : [...prev, target]));
  }, [pathname, menuData]);

  const toggleGroup = (i: number) =>
    setOpenIdx((prev) => (prev.includes(i) ? prev.filter((v) => v !== i) : [...prev, i]));

  return (
    <aside className="sidebar" aria-label="主選單">
      <div className="sidebar-brand">
        <Link to={APP_PATH + HOME_PATH} className="sidebar-logo">
          <img src="images/logo.svg" alt="" width={32} height={32} />
          <span className="sidebar-logo-text">{APP_FULL_NAME}</span>
        </Link>
        <button
          type="button"
          className="sidebar-collapse-btn"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "展開選單" : "收合選單"}
          title={collapsed ? "展開選單" : "收合選單"}
        >
          <i className={collapsed ? "icon-chevron-right" : "icon-chevron-left"} />
        </button>
      </div>
      <nav className="sidebar-nav">
        {menuData.map((group, i) => {
          const isOpen = openIdx.includes(i);
          const isActive = group.children.some((c) => pathname === APP_PATH + c.url);
          return (
            <div key={group.text} className={classCombine("nav-group", isOpen && "is-open", isActive && "is-active")}>
              <button
                type="button"
                className="nav-group-btn"
                onClick={() => (collapsed ? onToggleCollapse() : toggleGroup(i))}
                aria-expanded={isOpen}
                title={group.text}
              >
                <i className={classCombine("nav-group-icon", group.icon)} />
                <span className="nav-group-text">{group.text}</span>
                <i className="nav-caret icon-chevron-down" />
              </button>
              {isOpen && (
                <ul className="nav-items">
                  {group.children.map((c) => (
                    <li key={c.url}>
                      <NavLink
                        to={APP_PATH + c.url}
                        className={({ isActive: active }) => classCombine("nav-link-item", active && "active")}
                      >
                        {c.text}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default Menu;
