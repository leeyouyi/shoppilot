import { HTMLAttributes } from "react";
import { classCombine } from "ui-kit/consts";

const ButtonArea = (props: HTMLAttributes<HTMLDivElement>): JSX.Element => {
  const { className, children, ...other } = props;
  return (
    <div className={classCombine(`btn-area`, className)} {...other}>
      {children}
    </div>
  );
};

export default ButtonArea;
