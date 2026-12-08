import { useEffect, useState } from "react";
import {
  Accordion as BsAccordion,
  AccordionCollapse,
  AccordionToggle,
} from "react-bootstrap";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import { classCombine, isUndefined } from "ui-kit/consts";
import AccordionBadge from "./components/Badge";
import { AccordionProps } from "./type";

const Accordion = (props: AccordionProps): JSX.Element => {
  const {
    children,
    title,
    icon,
    subTitle,
    defaultOpen = true,
    open,
    onChange,
    className,
    titleClassName,
    style,
    todoCount,
    isDone,
    onDelete,
  } = props;
  const [isOpen, setIsOpen] = useState(defaultOpen);

  useEffect(() => {
    if (onChange && !isUndefined(open)) {
      setIsOpen(open);
    }
  }, [open]);

  return (
    <BsAccordion className={className} activeKey={isOpen ? title : "close"}>
      <div className="d-flex align-items-center">
        <AccordionToggle
          as="a"
          style={{ cursor: "pointer", ...style }}
          className={classCombine(
            "table-tit",
            "flex-fill",
            isOpen ? "" : "collapsed",
            titleClassName
          )}
          eventKey={title}
          onClick={() => {
            if (isUndefined(open)) {
              setIsOpen((prev) => !prev);
            } else if (onChange) {
              onChange(!isOpen);
            }
          }}
        >
          {icon}
          <span>
            {title}
            {subTitle && <small> {subTitle}</small>}

            <AccordionBadge todoCount={todoCount} isDone={isDone} />
          </span>
        </AccordionToggle>
        {onDelete && (
          <Button
            as="a"
            className="mt5"
            variant={ButtonVariantEnum.icon}
            onClick={onDelete}
          >
            <i className="icon-trash" />
          </Button>
        )}
      </div>

      <AccordionCollapse style={{ marginBottom: "10px" }} eventKey={title}>
        <div>{children}</div>
      </AccordionCollapse>
    </BsAccordion>
  );
};

export default Accordion;
