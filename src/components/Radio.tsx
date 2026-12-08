import { ForwardedRef, forwardRef, InputHTMLAttributes } from "react";
import { ButtonGroup } from "react-bootstrap";
import { classCombine } from "ui-kit/consts";
import HelperText, { HelperTextProps } from "ui-kit/Form/HelperText";
import { Ioption } from "ui-kit/type";

export interface RadioProps
  extends InputHTMLAttributes<HTMLInputElement>,
    HelperTextProps {
  name: string;
  /** hook-form 必須啟用監聽，value 才會更新 */
  watchValue: () => void;
  /** hook-form 必須要知道 value，才能在指定位置加上 className: "active" */
  value: string;
  options: Ioption[];
}

/** Radio for hook-form */
const Radio = forwardRef(
  (props: RadioProps, ref: ForwardedRef<HTMLInputElement>): JSX.Element => {
    const {
      name,
      value,
      options,
      watchValue,
      error,
      helperText,
      disabled,
      ...other
    } = props;

    /** hook-form 必須啟用監聽，value 才會更新 */
    watchValue();

    return (
      <>
        <ButtonGroup toggle>
          {options.map((obj) => (
            <label
              key={obj.value}
              className={classCombine(
                "btn",
                "btn-light",
                disabled && "disabled",
                value === obj.value && "active"
              )}
            >
              <input
                type="radio"
                autoComplete="off"
                value={obj.value}
                checked={obj.value === value}
                {...{ ref, name, disabled, ...other }}
              />
              {obj.label}
            </label>
          ))}
        </ButtonGroup>
        <HelperText {...{ error, helperText }} />
      </>
    );
  }
);

export default Radio;
