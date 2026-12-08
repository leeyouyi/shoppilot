import Dialog from "components/Dialog";

import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";

interface RefundConfirmProps {
  _show: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
  onOkClick: () => void;
}
const RefundConfirm = (props: RefundConfirmProps): JSX.Element => {
  const {
    _show: [show, setShow],
    onOkClick,
  } = props;
  return (
    <Dialog
      size="sm"
      onHide={() => {
        setShow(false);
      }}
      show={show}
      title="退貨訂單資料"
      centered
      bodyClassName="ct"
      bottom={
        <>
          <Button
            startIcon={<i className="icon-cross" />}
            variant={ButtonVariantEnum.default}
            onClick={() => {
              setShow(false);
            }}
          >
            取消
          </Button>
          <Button
            startIcon={<i className="icon-check" />}
            variant={ButtonVariantEnum.warning}
            onClick={() => {
              if (onOkClick) {
                onOkClick();
              }
            }}
          >
            確定
          </Button>
        </>
      }
    >
      <p>退貨取消後即無法再恢復。</p>
      <p>確定是否退貨？</p>
      <p className="text-muted small">Demo 操作密碼：0000</p>
    </Dialog>
  );
};

export default RefundConfirm;
