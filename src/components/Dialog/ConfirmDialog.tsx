import { ReactNode } from "react";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import Dialog, { DialogProps } from ".";

export interface AlertDialogProps extends DialogProps {
  cancelBtnText?: string;
  /** cancel 按鈕 icon
   * @default <i className="icon-cross" />
   */
  cancelBtnIcon?: ReactNode;
  /** 自定義關閉按鈕行為 (取代預設 onClose) */
  onCancelClick?: (event: React.MouseEvent<HTMLElement, MouseEvent>) => void;
}

export interface ConfirmDialogProps extends AlertDialogProps {
  /** submit 按鈕文字
   * @default "完成"
   */
  submitBtnText?: string;
  /** submit 按鈕 icon
   * @default <i className="icon-check" />
   */
  submitBtnIcon?: ReactNode;
  submitBtnDisabled?: boolean;
}

const ConfirmDialog = (props: ConfirmDialogProps) => {
  const {
    bottom,
    maxWidth = "xs",
    submitBtnText = "完成",
    cancelBtnText = "關閉",
    submitBtnIcon = <i className="icon-check" />,
    cancelBtnIcon = <i className="icon-cross" />,
    submitBtnDisabled,
    onHide,
    onCancelClick,
    ...other
  } = props;

  return (
    <Dialog
      onHide={onHide}
      maxWidth={maxWidth}
      bottom={
        <>
          <Button
            variant={ButtonVariantEnum.default}
            startIcon={cancelBtnIcon}
            onClick={(e) => {
              if (onCancelClick) {
                onCancelClick(e);
              } else if (onHide) onHide();
            }}
          >
            {cancelBtnText}
          </Button>
          <Button
            type="submit"
            variant={ButtonVariantEnum.warning}
            startIcon={submitBtnIcon}
            disabled={submitBtnDisabled}
          >
            {submitBtnText}
          </Button>
        </>
      }
      {...other}
    />
  );
};
export default ConfirmDialog;
