import { forwardRef, ForwardedRef, InputHTMLAttributes } from "react";
import { Form, FormCheckProps } from "react-bootstrap";
import { generateRandomString } from "../consts";
import HelperText, { HelperTextProps } from "../Form/HelperText";
import { Ioption } from "../type";

export interface RadioProps
  extends FormCheckProps,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "name" | "onChange" | "value" | "size" | "type"
    >,
    HelperTextProps {
  /** 欄位名稱(改為 required)，依 name 組成 Radio Group */
  name: string;
  options: Ioption[];
}

const Radio = forwardRef(
  (props: RadioProps, ref: ForwardedRef<HTMLInputElement>): JSX.Element => {
    const {
      id = generateRandomString(12),
      name,
      value,
      options = [],
      error,
      helperText,
      onChange,
      inline,
    } = props;

    return (
      <>
        {options.map((obj, idx) => (
          <Form.Check
            {...(idx === 0 ? { ref } : {})}
            type="radio"
            key={obj.value}
            id={id + idx} // 有設定 id 點文字時才能觸發 onChange
            custom
            {...(onChange && { checked: obj.value === value })}
            {...obj}
            {...{ name, onChange, inline }}
          />
        ))}
        <HelperText {...{ error, helperText }} />
      </>
    );
  }
);

Radio.displayName = "Radio";
export default Radio;
