import { ReactNode, useState } from "react";
import ConfirmDialog, {
  ConfirmDialogProps,
} from "components/Dialog/ConfirmDialog";
import { IconButtonProps } from "components/IconButton";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";

export interface ConfirmIconButtonProps extends IconButtonProps {
  icon: ReactNode;
  confirmContent: ReactNode;
  onSubmit: ConfirmDialogProps["onSubmit"];
  dialogProps?: Omit<ConfirmDialogProps, "show" | "onHide" | "onSubmit">;
}

/** 刪除 IconButton with Confirm */
const ConfirmIconButton = (props: ConfirmIconButtonProps): JSX.Element => {
  const { icon, confirmContent, onSubmit, dialogProps, onClick, ...other } =
    props;

  const [open, setOpen] = useState(false);

  return (
    <>
      <ConfirmDialog
        show={open}
        onHide={() => {
          setOpen(false);
        }}
        onSubmit={onSubmit}
        {...dialogProps}
      >
        {confirmContent}
      </ConfirmDialog>
      <Button
        title="設定為最高管理者"
        variant={ButtonVariantEnum.icon}
        onClick={(e) => {
          setOpen(true);
          if (onClick) onClick(e);
        }}
        {...other}
      >
        {icon}
      </Button>
    </>
  );
};

export default ConfirmIconButton;
