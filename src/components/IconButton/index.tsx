import { ReactNode } from "react";
import Button, { ButtonProps } from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";

export interface IconButtonProps extends Omit<ButtonProps, "children"> {
  icon?: ReactNode;
}

/** Icon 按鈕 */
const IconButton = (props: IconButtonProps) => {
  const { variant = ButtonVariantEnum.icon, icon, ...other } = props;

  return (
    <Button variant={variant} {...other}>
      {icon}
    </Button>
  );
};

export default IconButton;
