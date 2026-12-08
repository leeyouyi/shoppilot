import styled from "@emotion/styled";
import { isUndefined } from "ui-kit/consts";

const BadgeErrorStyle = styled.span({
  background: "#ffe6e6",
  fontSize: "1.4rem",
  color: "#f1556c",
  border: "1px solid #f1556c",
  padding: "0",
  minWidth: "23px",
  marginLeft: "5px",
  borderRadius: "30px",
  lineHeight: "23px",
  textAlign: "center",
  position: "relative",
  top: "-1px",
});

const BadgeSuccessStyle = styled.i({
  background: "linear-gradient(to bottom, #1abc9c 0%, #67a254 100%)",
  fontSize: "1.4rem",
  color: "white",
  border: "1px solid #67a254",
  minWidth: "23px",
  marginLeft: "5px",
  borderRadius: "30px",
  lineHeight: "23px",
  textAlign: "center",
  position: "relative",
  top: "-1px",
  padding: "3.5px",
});

interface AccordionBadgeProps {
  todoCount: number | undefined;
  isDone: boolean | undefined;
}

const AccordionBadge = (props: AccordionBadgeProps): JSX.Element => {
  const { todoCount, isDone } = props;
  return isUndefined(todoCount) && isDone ? (
    <BadgeSuccessStyle className="icon-check" />
  ) : (
    <BadgeErrorStyle className="badge">{todoCount}</BadgeErrorStyle>
  );
};
export default AccordionBadge;
