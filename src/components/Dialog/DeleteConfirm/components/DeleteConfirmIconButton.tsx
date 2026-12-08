import { useState } from "react";
import DeleteIconButton from "components/IconButton/components/DeleteIconButton";
import DeleteConfirm, { type DeleteConfirmProps } from "..";

export type DeleteConfirmIconButtonProps = Omit<
  DeleteConfirmProps,
  "show" | "onHide"
>;

/** 刪除 IconButton with Confirm */
const DeleteConfirmIconButton = (
  props: DeleteConfirmIconButtonProps
): JSX.Element => {
  const { onSubmit, ...other } = props;

  const [open, setOpen] = useState(false);

  return (
    <>
      <DeleteConfirm
        show={open}
        onHide={() => {
          setOpen(false);
        }}
        onSubmit={onSubmit}
        {...other}
      />
      <DeleteIconButton
        onClick={() => {
          setOpen(true);
        }}
      />
    </>
  );
};

export default DeleteConfirmIconButton;
