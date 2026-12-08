import { EnumRouter } from "App/consts";
import { closeNotify } from "features/notify/notifySlice";
import { ReactNode, useEffect } from "react";
import { Toast, ToastProps } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "store/hooks";

export interface NotifyToastProps extends ToastProps {
  header?: string;
  title?: ReactNode;
  type?: "success" | "failure" | "";
  message: ReactNode;
  /** click 背景時觸發關閉 */
  closeOnBackdropClick?: boolean;
  /** 關閉返回登入 */
  isGoLogin?: boolean;
}

const NotifyToast = (props: NotifyToastProps): JSX.Element => {
  const {
    closeOnBackdropClick = true,
    show,
    autohide,
    delay,
    header,
    title,
    message,
    type,
    // onClose, // function 無法透過 store 傳遞 A non-serializable value was detected in the state
    children,
    isGoLogin,
  } = props;
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleClose = () => {
    dispatch(closeNotify());
    if (isGoLogin) {
      navigate(EnumRouter.登入);
    }
  };
  // const isClode;
  useEffect(() => {
    // if (onClose && show && autohide && delay && delay > 0) {
    //   setTimeout(() => {
    //     onClose();
    //   }, delay);
    // }
    if (show && autohide && delay && delay > 0) {
      setTimeout(() => {
        handleClose();
      }, delay);
    }
  }, [show, autohide, delay]);

  useEffect(() => {}, []);

  return (
    <div
      style={{
        display: show ? "unset" : "none",
        position: "absolute",
        top: 0,
        width: "100%",
        height: "100%",
        zIndex: "5000",
        // backgroundColor: 'rgba(0, 0, 0, 0.1)',
      }}
      {...(closeOnBackdropClick ? { onClick: handleClose } : {})}
    >
      <Toast
        show={show}
        autohide={autohide}
        delay={delay}
        onClose={handleClose}
      >
        <Toast.Header>
          <strong className="mr-auto">{header}</strong>
        </Toast.Header>
        <Toast.Body className="ct">
          <div className={`trans_info mb0 ${type}`}>
            {type && (
              <div className="status">
                {type === "success" ? (
                  <i className="icon-checkmark-circle" />
                ) : (
                  <i className="icon-sad" />
                )}
              </div>
            )}
            <div className="info">{title}</div>
          </div>
          <p>{message}</p>
          {children}
        </Toast.Body>
      </Toast>
    </div>
  );
};

export default NotifyToast;
