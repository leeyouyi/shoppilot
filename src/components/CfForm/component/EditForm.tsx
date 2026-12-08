import DivSX, { DivSXProps } from "ui-kit/@emotion/DivSX";
import { classCombine } from "ui-kit/consts";

const EditForm = (props: DivSXProps): JSX.Element => {
  const { className, children, sx, ...other } = props;
  return (
    <DivSX
      className={classCombine(`edit-form`, className)}
      sx={{ position: "initial", ...sx }}
      {...other}
    >
      {children}
    </DivSX>
  );
};

export default EditForm;
