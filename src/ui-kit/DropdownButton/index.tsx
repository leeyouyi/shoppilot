import { ReactNode } from "react";
import { ButtonGroup, Dropdown, DropdownProps } from "react-bootstrap";
import { DropdownMenuProps } from "react-bootstrap/esm/DropdownMenu";
import { DropdownToggleProps } from "react-bootstrap/esm/DropdownToggle";
import ButtonVariantEnum from "../Button/enum";
import Icon from "../Icon";
import { IconsEnum } from "../Icon/svg";

export interface DropdownButtonProps extends DropdownToggleProps {
  variant?: ButtonVariantEnum;
  /** 主按鈕內容，可放入字串、HTML Tag、Icon */
  btnTitle: ReactNode;
  /** 開頭 Icon，可放入字串、HTML Tag、Icon (default: undefind) */
  startIcon?: ReactNode;
  /** 結尾 Icon，可放入字串、HTML Tag、Icon (default: `<Icon icon={IconsEnum.ChevronDown} />`) */
  endIcon?: ReactNode;
  /** react-bootstrap <Dropdown /> 的屬性設定，ex: drop, alignRight，詳見 https://react-bootstrap-v4.netlify.app/components/dropdowns/#dropdown-props */
  dropdownProps?: DropdownProps;

  dropdownMenuProps?: DropdownMenuProps;
}

const DropdownButton = (props: DropdownButtonProps) => {
  const {
    btnTitle,
    startIcon,
    endIcon = <Icon icon={IconsEnum.ChevronDown} />,
    dropdownProps,
    dropdownMenuProps,
    children,
    ...other
  } = props;

  return (
    <Dropdown as={ButtonGroup} {...dropdownProps}>
      <Dropdown.Toggle split {...other}>
        {startIcon && <>{startIcon} </>}
        {btnTitle}
        {/* 有 endIcon 時加上空白  */}
        {endIcon && <> {endIcon}</>}
      </Dropdown.Toggle>
      <Dropdown.Menu {...dropdownMenuProps}>{children}</Dropdown.Menu>
    </Dropdown>
  );
};

export default DropdownButton;
