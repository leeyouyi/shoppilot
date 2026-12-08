import { ButtonGroup, ToggleButton, ToggleButtonProps } from "react-bootstrap";

interface CheckBoxGroupProps {
  data: ToggleButtonProps[];
}

const CheckBoxGroup = (props: CheckBoxGroupProps): JSX.Element => {
  const { data } = props;
  return (
    <ButtonGroup className="btn-group-toggle">
      {data.map((v) => {
        const { type = "checkbox", variant = "light", ...other } = v;
        return <ToggleButton type={type} variant={variant} {...other} />;
      })}
      {/* <ToggleButton type="checkbox" variant="light" value="1" checked>
        Checked
      </ToggleButton>
      <ToggleButton type="checkbox" variant="light" value="2">
        Checked
      </ToggleButton>
      <ToggleButton type="checkbox" variant="light" value="3">
        Checked
      </ToggleButton> */}
    </ButtonGroup>
  );
};
export default CheckBoxGroup;
