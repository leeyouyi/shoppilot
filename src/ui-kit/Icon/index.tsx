import { HTMLAttributes } from "react";
import { IconsEnum } from "./svg";

interface IconProps extends HTMLAttributes<HTMLElement> {
  icon: IconsEnum;
  width?: number | string;
  strokeWidth?: number | string;
}

/** 圖示元件（以 bootstrap-icons 字型呈現） */
const Icon = (props: IconProps) => {
  const { style, icon, className, width, strokeWidth: _strokeWidth, ...other } = props;
  return (
    <i
      aria-hidden="true"
      className={`bi ${icon}${className ? ` ${className}` : ""}`}
      style={{ fontSize: `${width || 16}px`, lineHeight: 1, ...style }}
      {...other}
    />
  );
};

export default Icon;
