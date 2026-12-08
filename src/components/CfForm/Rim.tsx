import DivSX, { DivSXProps } from "ui-kit/@emotion/DivSX";
import { classCombine } from "ui-kit/consts";

const Rim = (props: DivSXProps): JSX.Element => {
  const { className, children, ...other } = props;
  return (
    <DivSX className={classCombine(`rim`, className)} {...other}>
      {children}
    </DivSX>
  );
};

export default Rim;
