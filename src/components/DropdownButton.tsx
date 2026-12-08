import TvDropdownButton, {
  DropdownButtonProps,
} from "ui-kit/DropdownButton";

const DropdownButton = (props: DropdownButtonProps) => {
  const { endIcon = "", split = false, children, ...other } = props;
  return (
    <TvDropdownButton {...{ endIcon, split, ...other }}>
      {children}
    </TvDropdownButton>
  );
};

export default DropdownButton;
