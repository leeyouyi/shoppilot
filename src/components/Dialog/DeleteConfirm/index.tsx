import ConfirmDialog, { type ConfirmDialogProps } from "../ConfirmDialog";

export interface DeleteConfirmProps
  extends Omit<ConfirmDialogProps, "onSubmit"> {
  /** 回傳 true 時自動關閉 Confirm */
  onSubmit: (e?: React.FormEvent<Element>) => Promise<boolean>;
}

/** 刪除Dialog
 * @param onSubmit 回傳 true 時自動關閉 Confirm
 */
const DeleteConfirm = (props: DeleteConfirmProps): JSX.Element => {
  const {
    submitBtnText = "確定",
    size = "sm",
    headerTitle = "確定刪除",
    onHide,
    onSubmit,
    children = "確定刪除此筆資料？",
    ...other
  } = props;

  return (
    <ConfirmDialog
      onHide={onHide}
      submitBtnText={submitBtnText}
      size={size}
      headerTitle={headerTitle}
      onSubmit={async (e) => {
        const apiSuccess = await onSubmit(e);
        if (apiSuccess) {
          if (onHide) onHide();
        }
      }}
      {...other}
    >
      {children}
    </ConfirmDialog>
  );
};

export default DeleteConfirm;
