import { ReactNode } from "react";
import { ButtonGroup, Dropdown, DropdownProps } from "react-bootstrap";
import Button, { ButtonProps } from "../Button";
import Icon from "../Icon";
import { IconsEnum } from "../Icon/svg";

export interface SplitDropdownButtonProps extends ButtonProps {
  /** 主按鈕內容，可放入字串、HTML Tag、Icon */
  btnTitle: ReactNode;
  /** toggle 按鈕內容，可放入字串、HTML Tag、Icon (default: `<Icon icon={IconsEnum.ChevronDown} />`) */
  toggleIcon?: ReactNode;
  /** react-bootstrap <Dropdown /> 的屬性設定，ex: drop, alignRight，詳見 https://react-bootstrap-v4.netlify.app/components/dropdowns/#dropdown-props */
  dropdownProps?: DropdownProps;
}

const SplitDropdownButton = (props: SplitDropdownButtonProps) => {
  const {
    variant,
    btnTitle,
    toggleIcon = <Icon icon={IconsEnum.ChevronDown} />,
    size,
    dropdownProps,
    children,
    ...other
  } = props;

  return (
    <Dropdown as={ButtonGroup} {...dropdownProps}>
      <Button variant={variant} size={size} {...other}>
        {btnTitle}
      </Button>
      <Dropdown.Toggle split variant={variant} size={size}>
        {toggleIcon}
      </Dropdown.Toggle>
      <Dropdown.Menu>{children}</Dropdown.Menu>
    </Dropdown>
  );
};

export default SplitDropdownButton;
