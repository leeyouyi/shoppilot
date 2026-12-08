import { useEffect, useState } from "react";
import { isUndefined } from "ui-kit/consts";
import Button from "ui-kit/Button";
import { useNavigate } from "react-router-dom";
import Dialog from "components/Dialog";
import ButtonVariantEnum from "ui-kit/Button/enum";
import { EnumRouter } from "App/consts";
import { APP_PATH } from "config";
import { useSelector } from "react-redux";
import { RootState } from "store";

/** 登入後觸發，若未設定過「登入密碼」或「操作密碼」，強制導頁至「密碼設定頁面」 */
const NotifyChangePassword = () => {
  const loginInfo = useSelector((state: RootState) => state.loginInfo);
  // const { passwordChanged, passwordExpired, passwordExpireIn10Days } =
  //   loginInfo;
  // const location = useLocation();
  const navigate = useNavigate();
  // const { passwordChanged, hasTransactionSecureWord } =
  //   useAppSelector(selectUserInfo);

  const [show, setShow] = useState(false);
  const [title, setTitle] = useState(<div />);
  const [btnText, setbtnText] = useState("");
  const [btnCancelText, setBtnCancelText] = useState("");

  const handleClose = () => {
    if (btnCancelText === "") {
      navigate(APP_PATH + EnumRouter.登入密碼設定);
    }
    setShow(false);
  };

  const handleChangePsw = () => {
    navigate(APP_PATH + EnumRouter.登入密碼設定);
    setShow(false);
  };

  const handleToInfo = () => {
    navigate(APP_PATH + EnumRouter.基本資料);
    setShow(false);
  };

  useEffect(() => {
    if (isUndefined(loginInfo)) {
      return;
    }
    const {
      passwordChanged,
      passwordExpired,
      passwordExpireDays,
      passwordExpireIn10Days,
    } = loginInfo;

    /** 有無更換過密碼  false為第一次登入 需更改密碼 */
    if (!passwordChanged) {
      setTitle(
        <div>
          親愛的用戶你好 :
          <span className="color-red"> 第一次登入，請您變更密碼 ! </span>
        </div>
      );
      setbtnText("前往變更密碼");
      setShow(true);
      /** 密碼逾期通知  true為逾期 */
    } else if (passwordExpired) {
      setTitle(
        <div>
          親愛的用戶你好 :
          <p className="color-red" style={{ margin: 0 }}>
            您上次修改的密碼日期已逾[{passwordExpireDays}]日，為確保資訊安全，
          </p>
          <p className="color-red">請定期更改您的密碼，謝謝。 </p>
        </div>
      );
      setbtnText("變更登入密碼");
      setBtnCancelText("沿用舊密碼");
      setShow(true);

      /** 密碼10天后到期通知  true為10天後到期 */
    } else if (passwordExpireIn10Days) {
      setTitle(
        <div>
          親愛的用戶你好 :
          <p className="color-red" style={{ margin: 0 }}>
            密碼將於10天後到期，為維護資訊安全，
          </p>
          <p className="color-red">請定期更改您的密碼，謝謝。 </p>
        </div>
      );
      setbtnText("變更登入密碼");
      setBtnCancelText("下次修改");
      setShow(true);
    }
  }, [loginInfo]);


  return (
    <Dialog
      onHide={handleClose}
      show={show}
      title="系統訊息"
      centered
      bodyClassName="ct"
      bottom={
        <>
          {btnCancelText !== "" && (
            <Button variant={ButtonVariantEnum.default} onClick={handleToInfo}>
              {btnCancelText}
            </Button>
          )}
          <Button variant={ButtonVariantEnum.warning} onClick={handleChangePsw}>
            {btnText}
          </Button>
        </>
      }
    >
      {title}
    </Dialog>
  );
};

export default NotifyChangePassword;
