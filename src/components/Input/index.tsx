import {
  forwardRef,
  ForwardedRef,
  ReactNode,
  InputHTMLAttributes,
  useRef,
} from "react";
import { Form, FormControlProps, InputGroup } from "react-bootstrap";
import { classCombine } from "ui-kit/consts";
import HelperText, { HelperTextProps } from "ui-kit/Form/HelperText";

export interface CustomInputProps extends HelperTextProps {
  /** 欄位名稱(改為 required) */
  name: string;
  /** 開頭裝飾，可放入字串、HTML Tag、Icon */
  startAdornment?: ReactNode;
  /** 開頭裝飾預設在 <InputGroup.Text /> 裡，customStartAdornment: true 時將移除 <InputGroup.Text /> */
  customStartAdornment?: boolean;
  /** 結尾裝飾，可放入字串、HTML Tag、Icon */
  endAdornment?: ReactNode;
  /** 結尾裝飾預設在 <InputGroup.Text /> 裡，customStartAdornment: true 時將移除 <InputGroup.Text /> */
  customEndAdornment?: boolean;
}

export interface InputProps
  extends Omit<FormControlProps, "type">,
    Omit<
      InputHTMLAttributes<HTMLInputElement>,
      "name" | "onChange" | "value" | "size"
    >,
    CustomInputProps {}

const Input = forwardRef(
  (props: InputProps, ref: ForwardedRef<HTMLInputElement>): JSX.Element => {
    const {
      name,
      value,
      onChange,
      startAdornment,
      customStartAdornment,
      endAdornment,
      customEndAdornment,
      type,
      error,
      helperText,
      minLength,
      ...other
    } = props;

    const localRef = useRef<HTMLInputElement | null>(null);

    return (
      <>
        <InputGroup
          // Ray 建議使用 'has-error' 20220617
          // hasValidation={error}
          className={classCombine(error && "has-error")}
        >
          {startAdornment && (
            <InputGroup.Prepend>
              {customStartAdornment ? (
                startAdornment
              ) : (
                <InputGroup.Text>{startAdornment}</InputGroup.Text>
              )}
            </InputGroup.Prepend>
          )}
          <Form.Control
            ref={(ele: HTMLInputElement) => {
              localRef.current = ele;
              if (ref) {
                if (typeof ref === "function") {
                  ref(ele);
                } else if (typeof ref === typeof localRef) {
                  // eslint-disable-next-line no-param-reassign
                  ref.current = ele;
                }
              }
            }}
            isInvalid={error}
            {...{ name, value, onChange, type, ...other }}
          />
          {endAdornment && (
            <InputGroup.Append>
              {customEndAdornment ? (
                endAdornment
              ) : (
                <InputGroup.Text>{endAdornment}</InputGroup.Text>
              )}
            </InputGroup.Append>
          )}
        </InputGroup>
        <HelperText error={error} helperText={helperText} />
      </>
    );
  }
);

Input.displayName = "Input";
export default Input;
