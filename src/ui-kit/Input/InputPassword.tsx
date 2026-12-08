import { forwardRef, ForwardedRef, useState } from "react";
import Icon from "../Icon";
import { IconsEnum } from "../Icon/svg";
import Input, { InputProps } from ".";

const InputPassword = forwardRef(
  (props: InputProps, ref: ForwardedRef<HTMLInputElement>): JSX.Element => {
    const { startAdornment, ...other } = props;

    const [showPsw, setShowPsw] = useState(false);

    return (
      <Input
        ref={ref}
        {...other}
        type={showPsw ? "text" : "password"}
        endAdornment={
          showPsw ? (
            <Icon
              icon={IconsEnum.Eye}
              onClick={() => setShowPsw(false)}
            />
          ) : (
            <Icon
              icon={IconsEnum.EyeSlash}
              onClick={() => setShowPsw(true)}
            />
          )
        }
      />
    );
  }
);

InputPassword.displayName = "InputPassword";
export default InputPassword;
