import { HTMLAttributes } from "react";
import { css } from "@emotion/css";
import { classCombine } from "ui-kit/consts";
import { CustomButtonProps } from ".";
import ButtonVariantEnum from "./enum";

export interface FileUploadProps
  extends Omit<HTMLAttributes<HTMLInputElement>, "variant">,
    CustomButtonProps {}

const FileUpload = (props: FileUploadProps) => {
  const {
    className,
    variant = ButtonVariantEnum.primary,
    rounded,
    startLabel,
    endLabel,
    startIcon,
    endIcon,
    width,
    block,
    style,
    children = "Upload",
    ...other
  } = props;

  const styleToClass = css({ ...style });

  return (
    <div
      className={classCombine(
        "fileupload",
        "btn",
        styleToClass,
        className,
        variant && `btn-${variant}`,
        rounded && "btn-rounded",
        width && `width-${width}`,
        block && "btn-block"
      )}
      {...other}
    >
      <span>
        {startLabel && <span className="btn-label">{startLabel}</span>}
        {startIcon && <span className="mr-1">{startIcon}</span>}
        {children}
        {endIcon && <span className="ml-1">{endIcon}</span>}
        {endLabel && <span className="btn-label-right">{endLabel}</span>}
      </span>
      <input type="file" className="upload" />
    </div>
  );
};

export default FileUpload;
