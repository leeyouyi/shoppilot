import { forwardRef, ForwardedRef, InputHTMLAttributes } from "react";
import { classCombine } from "ui-kit/consts";
import HelperText, { HelperTextProps } from "ui-kit/Form/HelperText";

export type CheckBoxProps = InputHTMLAttributes<HTMLInputElement> &
  HelperTextProps;

/** 平台 CheckBox */
const CheckBox = forwardRef(
  (props: CheckBoxProps, ref: ForwardedRef<HTMLInputElement>) => {
    const { children, checked, error, helperText, disabled, ...other } = props;

    return (
      <>
        <div className="btn-group-toggle btn-group">
          <label
            className={classCombine(
              "btn",
              "btn-light",
              disabled && "disabled",
              checked && "active"
            )}
          >
            <input
              ref={ref}
              type="checkbox"
              {...{ disabled, checked, ...other }}
            />
            {children}
          </label>
        </div>
        <HelperText {...{ error, helperText }} />
      </>
    );
  }
);

export default CheckBox;
