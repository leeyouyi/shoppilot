import DivSX, { DivSXProps } from "ui-kit/@emotion/DivSX";
import { classCombine } from "ui-kit/consts";

const ScrollTableDiv = (props: DivSXProps): JSX.Element => {
  const { className, children, ...other } = props;
  return (
    <DivSX className={classCombine(`scroll_table`, className)} {...other}>
      {children}
    </DivSX>
  );
};

export default ScrollTableDiv;
