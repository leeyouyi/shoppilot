import { ChangeEvent } from "react";
import { Form, FormFileProps } from "react-bootstrap";
import HelperText, { HelperTextProps } from "../Form/HelperText";

export interface InputFileProps
  // label 由 file 取得，不需傳入
  extends Omit<FormFileProps, "label">,
    HelperTextProps {
  /** 欄位名稱(改為 required) */
  name: string;
  /** file 資料 */
  file: File | null;
  onChange: (
    { name, value }: { name: string; value: File | null },
    e?:
      | ChangeEvent<HTMLInputElement>
      | React.MouseEvent<SVGSVGElement, MouseEvent>
  ) => void;
  placeholder?: string;
}

const InputFile = (props: InputFileProps) => {
  const {
    custom = true,
    placeholder = "",
    name,
    file,
    onChange,
    error,
    helperText,
    ...other
  } = props;

  const label = file ? file.name : placeholder;
  return (
    <>
      <Form.File
        {...(custom
          ? {}
          : {
              className: "form-control-plaintext", // form-control 時才會垂直置中
            })}
        {...{ custom, ...other }}
      >
        <Form.File.Input
          isInvalid={error}
          name={name}
          {...(custom ? { value: "" } : {})}
          onChange={(e: ChangeEvent<HTMLInputElement>) => {
            onChange(
              {
                name,
                value: e.target.files ? e.target.files[0] : e.target.files,
              },
              e
            );
          }}
        />
        {custom && (
          <Form.File.Label data-browse="請選擇">
            {label}
            {/* {file && (
              <Icon
                icon={IconsEnum.Xmark}
                style={{ marginLeft: '10px' }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onChange({ name, value: null }, e);
                }}
              />
            )} */}
          </Form.File.Label>
        )}
      </Form.File>
      <HelperText {...{ error, helperText }} />
    </>
  );
};

export default InputFile;
