import IconButton, { IconButtonProps } from "..";

/** 編輯 IconButton */
const EditIconButton = (props: IconButtonProps) => {
  const {
    title = "編輯",
    icon = <i className="icon-edit" />,
    ...other
  } = props;

  return <IconButton title={title} icon={icon} {...other} />;
};

export default EditIconButton;
