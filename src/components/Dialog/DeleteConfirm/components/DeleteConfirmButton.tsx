import { useState } from "react";
import Button from "ui-kit/Button";
import DeleteConfirm, { type DeleteConfirmProps } from "..";

interface DeleteConfirmButtonProps
  extends Omit<DeleteConfirmProps, "open" | "onClose"> {
  disabled?: boolean;
}

/** 刪除 Button with Confirm */
const DeleteConfirmButton = (props: DeleteConfirmButtonProps): JSX.Element => {
  const { disabled, ...other } = props;

  const [open, setOpen] = useState(false);

  return (
    <>
      <DeleteConfirm
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        onSubmit={other.onSubmit}
        {...other}
      />
      <Button
        disabled={disabled}
        onClick={() => {
          setOpen(true);
        }}
      >
        刪除
      </Button>
    </>
  );
};

export default DeleteConfirmButton;
