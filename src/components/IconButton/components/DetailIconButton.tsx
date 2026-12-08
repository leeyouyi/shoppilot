import IconButton, { IconButtonProps } from "..";

/** 查看 IconButton */
const DetailIconButton = (props: IconButtonProps) => {
  const {
    title = "查看",
    icon = <i className="icon-eye-2" />,
    ...other
  } = props;

  return <IconButton title={title} icon={icon} {...other} />;
};

export default DetailIconButton;
