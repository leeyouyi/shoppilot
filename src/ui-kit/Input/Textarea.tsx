import { forwardRef, ForwardedRef, TextareaHTMLAttributes } from "react";
import { Form, FormControlProps, InputGroup } from "react-bootstrap";
import HelperText from "../Form/HelperText";
import { CustomInputProps } from ".";

export interface TextareaProps
  extends FormControlProps,
    Omit<
      TextareaHTMLAttributes<HTMLTextAreaElement>,
      "name" | "onChange" | "value"
    >,
    CustomInputProps {}

const Textarea = forwardRef(
  (
    props: TextareaProps,
    ref: ForwardedRef<HTMLTextAreaElement>
  ): JSX.Element => {
    const { startAdornment, endAdornment, error, helperText, ...other } = props;

    return (
      <>
        <InputGroup hasValidation={error}>
          {startAdornment && (
            <InputGroup.Prepend>
              <InputGroup.Text>{startAdornment}</InputGroup.Text>
            </InputGroup.Prepend>
          )}
          <Form.Control
            ref={ref}
            as="textarea"
            rows={5}
            isInvalid={error}
            {...other}
          />
          {endAdornment && (
            <InputGroup.Append>
              <InputGroup.Text>{endAdornment}</InputGroup.Text>
            </InputGroup.Append>
          )}
        </InputGroup>
        <HelperText {...{ error, helperText }} />
      </>
    );
  }
);

Textarea.displayName = "Textarea";
export default Textarea;
