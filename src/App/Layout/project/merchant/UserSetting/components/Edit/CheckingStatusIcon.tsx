import { Spinner } from "react-bootstrap";

export interface CheckingStatusIconProps {
  isLoading: boolean;
  status: "success" | "error" | "";
}

/** 檢查狀態的icon */
const CheckingStatusIcon = (props: CheckingStatusIconProps) => {
  const { isLoading, status } = props;

  return isLoading ? (
    <Spinner animation="border" />
  ) : (
    <>
      {status === "success" && (
        <i
          title="您可以使用這個帳號"
          className="icon-check"
          style={{ color: "#67a254" }}
        />
      )}
      {status === "error" && (
        <i
          title="此帳號已存在"
          className="icon-cross"
          style={{ color: "#eb6d71" }}
        />
      )}
    </>
  );
};

export default CheckingStatusIcon;
