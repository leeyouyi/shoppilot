import { ReactNode } from "react";
import SweetAlert from "react-bootstrap-sweetalert";
import { SweetAlertProps } from "react-bootstrap-sweetalert/dist/types";

export interface AlertProps extends SweetAlertProps {
  children: ReactNode;
}

/** react-bootstrap-sweetalert */
const Alert = (props: AlertProps): JSX.Element => {
  const {
    children,
    showConfirm = true,
    showCancel = !showConfirm,
    confirmBtnText = showCancel ? "確認" : "關閉",
    cancelBtnText = showConfirm ? "取消" : "關閉",
    onConfirm,
    // onCancel 才會被 Esc 觸發
    onCancel = onConfirm,
    ...other
  } = props;

  return (
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    <SweetAlert
      // confirmBtnCssClass={confirmBtnClass}
      confirmBtnStyle={{ textDecoration: "none", margin: "0 4px" }}
      // cancelBtnCssClass={cancelBtnClass}
      cancelBtnStyle={{ textDecoration: "none", margin: "0 4px" }}
      showCancel={showCancel}
      showConfirm={showConfirm}
      confirmBtnText={confirmBtnText}
      cancelBtnText={cancelBtnText}
      onConfirm={onConfirm}
      onCancel={onCancel}
      {...other}
    >
      {children}
    </SweetAlert>
  );
};

export default Alert;
