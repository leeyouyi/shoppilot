import { Link, useNavigate } from "react-router-dom";
import { useLogoutMutation } from "features/api/merchantApi";
import { EnumRouter } from "App/consts";
import { APP_PATH } from "config";
import { useAppSelector } from "store/hooks";
import { selectLoginInfo } from "features/loginInfo/loginInfoSlice";
import { selectUserInfo } from "features/user/userInfoSlice";

interface HeaderProps {
  onOpenMenu: () => void;
}

/** 頂部列：商店名稱、使用者、登出 */
const Header = ({ onOpenMenu }: HeaderProps): JSX.Element => {
  const navigate = useNavigate();
  const { merchantName, marketingName } = useAppSelector(selectLoginInfo);
  const { userId, identityName } = useAppSelector(selectUserInfo);
  const [logoutMutation] = useLogoutMutation();

  const handleLogout = async () => {
    await logoutMutation();
    navigate(`/${EnumRouter.登入}`);
  };

  return (
    <header className="topbar">
      <button
        type="button"
        className="topbar-menu-btn"
        aria-label="開啟選單"
        onClick={onOpenMenu}
      >
        <i className="icon-menu" />
      </button>
      <div className="topbar-store">
        <i className="icon-store" />
        <span className="topbar-store-name">{marketingName}</span>
        <span className="topbar-company">{merchantName}</span>
      </div>
      <div className="topbar-actions">
        <Link className="topbar-link" to={APP_PATH + EnumRouter.關於專案}>
          <i className="icon-info" />
          <span>關於這個專案</span>
        </Link>
        <div className="topbar-user">
          <span className="topbar-avatar" aria-hidden="true">
            {(userId || "?").slice(0, 1).toUpperCase()}
          </span>
          <span className="topbar-user-id">{userId}</span>
          {identityName && <span className="role-badge">{identityName}</span>}
        </div>
        <button
          type="button"
          className="topbar-icon-btn"
          onClick={handleLogout}
          aria-label="登出"
          title="登出"
        >
          <i className="icon-logout" />
        </button>
      </div>
    </header>
  );
};

export default Header;
