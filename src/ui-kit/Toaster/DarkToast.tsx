import { CSSProperties, HTMLAttributes } from "react";
import { Toast } from "react-hot-toast";
import { Message, ToastBsAlert } from ".";

const darkToastStyle: CSSProperties = {
  borderRadius: "10px",
  background: "#333",
  color: "#fff",
};

export interface DarkToastProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "id">,
    Toast {}

const DarkToast = (props: DarkToastProps): JSX.Element => {
  const { id } = props;

  return (
    <ToastBsAlert key={id} variant="dark" style={darkToastStyle}>
      <Message {...props} />
      {/* 有延遲關閉的問題 */}
      {/* <Icon
        icon={IconsEnum.Xmark}
        onClick={() => {
          console.log(id);
          toast.dismiss(id);
        }}
        style={{ opacity: 0.2 }}
      /> */}
    </ToastBsAlert>
  );
};

export default DarkToast;
