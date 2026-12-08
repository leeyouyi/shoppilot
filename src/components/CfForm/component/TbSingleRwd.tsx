import DivSX, { DivSXProps } from "ui-kit/@emotion/DivSX";
import { classCombine } from "ui-kit/consts";

const TbSingleRwd = (props: DivSXProps): JSX.Element => {
  const { className, children, ...other } = props;
  return (
    <DivSX className={classCombine(`tb-single-rwd`, className)} {...other}>
      {children}
    </DivSX>
  );
};

export default TbSingleRwd;
