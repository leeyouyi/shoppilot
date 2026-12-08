import { useEffect, useState } from "react";
import styled from "@emotion/styled";
import Button from "ui-kit/Button";
import { Accordion as BsAccordion, Card } from "react-bootstrap";
import ButtonVariantEnum from "ui-kit/Button/enum";
import Icon from "ui-kit/Icon";
import { IconsEnum } from "ui-kit/Icon/svg";
import { AccordionProps } from "./type";

const FlexDiv = styled.div({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
});

const Accordion = (props: AccordionProps): JSX.Element => {
  const {
    data: tempData,
    defaultOpenByEventKey,
    style,
    closeStartIconAnimation = false,
    closeEndIconAnimation = false,
    startIcon,
    endIcon = IconsEnum.AngleDown,
    endContent,
    startContent,
    ...other
  } = props;
  const [data, setdata] = useState(tempData);
  const [selectedName, setSelectedName] = useState<null | string>(null);

  useEffect(() => {
    if (tempData) {
      setdata(tempData);
    }
  }, [tempData]);

  // const ButtonToggle = (param: {
  //   children: React.ReactNode;
  //   targetEventKey: string;
  //   onClickFunc: () => void;
  // }) => {
  //   const onSelect = useAccordionToggle(param.targetEventKey, () =>
  //     param.onClickFunc(),
  //   );

  //   return <Button onClick={onSelect}>{param.children}</Button>;
  // };

  return (
    <BsAccordion
      style={style}
      defaultActiveKey={defaultOpenByEventKey}
      onSelect={(selected) => {
        setSelectedName(selected);
      }}
      {...other}
    >
      {data.map((obj, i) => (
        <Card key={String(obj.eventKey + i)} style={{ margin: 0 }}>
          <Card.Header
            style={{
              margin: 0,
              padding: 0,
            }}
          >
            <BsAccordion.Toggle
              style={{
                width: "100%",
                padding: 0,
                textAlign: "left",
                ...obj.style,
              }}
              as={Button}
              variant={ButtonVariantEnum.link}
              eventKey={obj.eventKey}
              onClick={() => {
                if (obj.onClick) {
                  obj.onClick();
                }
              }}
            >
              <div
                style={{
                  padding: "16px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <FlexDiv>
                  {startContent && <div>{startContent}</div>}
                  {startIcon && (
                    <div
                      style={
                        selectedName === obj.eventKey &&
                        !closeStartIconAnimation
                          ? {
                              transform: "rotate(90deg)",
                              transition: "0.4s",
                              paddingRight: "16px",
                            }
                          : {
                              transition: "transform 0.4s",
                              paddingRight: "16px",
                            }
                      }
                    >
                      <Icon icon={startIcon} />
                    </div>
                  )}

                  {obj.title}
                </FlexDiv>
                <FlexDiv>
                  {endContent && <div>{endContent}</div>}
                  {endIcon && (
                    <div
                      style={
                        selectedName === obj.eventKey && !closeEndIconAnimation
                          ? {
                              transform: "rotate(90deg)",
                              transition: "0.4s",
                            }
                          : {
                              transition: "transform 0.4s",
                            }
                      }
                    >
                      <Icon icon={endIcon} />
                    </div>
                  )}
                </FlexDiv>
              </div>
            </BsAccordion.Toggle>

            {/* <ButtonToggle targetEventKey={v.eventKey} onClickFunc={v.onClick}>
              {v.title}
            </ButtonToggle> */}
          </Card.Header>
          <BsAccordion.Collapse eventKey={obj.eventKey}>
            <Card.Body>{obj.content}</Card.Body>
          </BsAccordion.Collapse>
        </Card>
      ))}
    </BsAccordion>
  );
};

export default Accordion;
