import { CSSProperties, Fragment } from "react";
import {
  Col,
  Nav,
  NavItem,
  NavLink,
  Row,
  TabContainer,
  TabContent,
  TabPane,
} from "react-bootstrap";
import { TabsProps } from "./type";

const Tabs = (props: TabsProps): JSX.Element => {
  const {
    data = [],
    onSelect,
    tabPosition = "top",
    variant = "tabs",
    tabColProps,
    childrenColProps,
    tabFullWidth = false,
    tabStyle: gTitleStyle,
    childrenStyle: gChildrenStyle,
    childrenGroupStyle,
    tabGroupStyle,

    ...other
  } = props;

  const getNavStyle = (): CSSProperties => {
    switch (tabPosition) {
      case "top":
        return {};
      case "left":
        return { flexDirection: "column" };
      case "right":
        return { flexDirection: "column" };
      default:
        return {};
    }
  };

  const getRowStyle = (): CSSProperties => {
    switch (tabPosition) {
      case "top":
        return { flexDirection: "column" };
      case "left":
        return { flexDirection: "row" };
      case "right":
        return { flexDirection: "row-reverse" };
      default:
        return {};
    }
  };

  const getNavClass = (): string => {
    let temp = `nav-${variant} `;
    if (tabFullWidth) {
      temp += "nav-justified";
    }
    return temp;
  };

  return (
    <TabContainer
      onSelect={(v, e) => {
        if (onSelect) onSelect(v, e);
      }}
      {...other}
    >
      <Row style={getRowStyle()}>
        <Col {...tabColProps}>
          <Nav
            className={getNavClass()}
            style={{ ...getNavStyle(), ...tabGroupStyle }}
          >
            {data.map((obj) => {
              const { eventKey, title, titleStyle, show = true } = obj;
              return (
                <Fragment key={eventKey + title}>
                  {show && (
                    <NavItem>
                      <NavLink
                        eventKey={eventKey}
                        style={{ ...gTitleStyle, ...titleStyle }}
                      >
                        {title}
                      </NavLink>
                    </NavItem>
                  )}
                </Fragment>
              );
            })}
          </Nav>
        </Col>
        <Col {...childrenColProps}>
          <TabContent style={childrenGroupStyle}>
            {data.map((obj) => {
              const {
                eventKey,
                title,
                children,
                childrenStyle,
                show = true,
              } = obj;

              return (
                <Fragment key={eventKey + title}>
                  {show && (
                    <TabPane
                      style={{ ...gChildrenStyle, ...childrenStyle }}
                      eventKey={eventKey}
                    >
                      {children}
                    </TabPane>
                  )}
                </Fragment>
              );
            })}
          </TabContent>
        </Col>
      </Row>
    </TabContainer>
  );
};
export default Tabs;
