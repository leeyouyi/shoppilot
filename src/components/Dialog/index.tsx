import ModalHeader from "react-bootstrap/esm/ModalHeader";
import {
  Modal,
  ModalTitle,
  ModalBody,
  ModalFooter,
  ModalProps,
} from "react-bootstrap";

export interface DialogProps extends ModalProps {
  showCloseButton?: boolean;
  // 表頭內容
  title?: React.ReactNode;
  // body內容
  children: React.ReactNode;
  // bottom內容
  bottom?: React.ReactNode;
  bodyClassName?: string;
  onSubmit?: React.FormEventHandler<HTMLFormElement>;
}

/** 自行塞入按鈕的浮動視窗 */
const Dialog = (props: DialogProps) => {
  const {
    // size = 'xl', // 不能給預設值，undefined 會對應到 md 大小
    backdrop = "static",
    show = false,
    showCloseButton = true,
    centered = true,
    title = "系統訊息",
    children,
    bottom,
    bodyClassName,
    onSubmit,
    style,
    ...other
  } = props;

  return (
    <Modal
      style={{ zIndex: 3000, ...style }}
      {...{ centered, show, backdrop, ...other }}
    >
      <ModalHeader closeButton={showCloseButton}>
        <ModalTitle>{title}</ModalTitle>
      </ModalHeader>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (onSubmit) {
            onSubmit(e);
          }
        }}
      >
        <ModalBody className={bodyClassName}>{children}</ModalBody>
        {bottom && <ModalFooter className="ct">{bottom}</ModalFooter>}
      </form>
    </Modal>
  );
};
export default Dialog;
