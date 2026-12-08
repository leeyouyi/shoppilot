import IconButton, { IconButtonProps } from "..";

/** 刪除 IconButton */
const DeleteIconButton = (props: IconButtonProps) => {
  const {
    title = "刪除",
    icon = <i className="icon-trash" />,
    ...other
  } = props;

  return <IconButton title={title} icon={icon} {...other} />;
};

export default DeleteIconButton;
