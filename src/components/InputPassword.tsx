import { forwardRef, ForwardedRef, useState } from "react";
import styled from "@emotion/styled";
import Input, { InputProps } from "./Input";

const ToggleButton = styled.button`
  text-decoration: none;
  display: flex;
  align-items: center;
  opacity: 0.5;
  color: #2d97eb;
  outline: none !important;
  border: 0;
  background-color: initial;
  > i {
    font-size: 2rem;
  }
  &:hover,
  &:focus {
    color: #ff7e00;
  }
`;

const InputPassword = forwardRef(
  (props: InputProps, ref: ForwardedRef<HTMLInputElement>): JSX.Element => {
    const [showPsw, setShowPsw] = useState<boolean>(true);
    const { minLength, ...other } = props;

    const handleToggleEyes = () => setShowPsw((prev) => !prev);

    return (
      <Input
        ref={ref}
        customEndAdornment
        minLength={minLength}
        maxLength={20}
        {...other}
        type={!showPsw ? "text" : "password"}
        endAdornment={
          <ToggleButton
            type="button"
            className="password-icon"
            title="顯示隱藏密碼"
            onClick={handleToggleEyes}
          >
            {showPsw ? (
              <i className="icon-hide" />
            ) : (
              <i className="icon-eye-2" />
            )}
          </ToggleButton>
        }
      />
    );
  }
);

InputPassword.displayName = "InputPassword";
export default InputPassword;
