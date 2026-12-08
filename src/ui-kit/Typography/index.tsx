/* eslint-disable default-case */
/* eslint-disable no-duplicate-case */

import { TypographyEnum } from "./enum";
import { TypographyProps } from "./type";

const Typography = (props: TypographyProps): JSX.Element => {
  const {
    component = TypographyEnum.p,
    className,
    bsClass,
    gutterBottom = false,
    display,
    children,
    style,
    align,
    noWrap,
    paragraph,
    onClick,
  } = props;

  const getStyle = (): React.CSSProperties => {
    const marginBottomVal: React.CSSProperties = { marginBottom: "0.35rem" };
    const paragraphVal: React.CSSProperties = { marginBottom: "16px" };
    const displayVal: React.CSSProperties = { display };
    const alignVal: React.CSSProperties = { textAlign: align };
    const noWrapVal: React.CSSProperties = {
      overflow: "hidden",
      textOverflow: "ellipsis",
      whiteSpace: "nowrap",
    };

    return {
      ...style,
      ...(gutterBottom ? marginBottomVal : {}),
      ...(display ? displayVal : {}),
      ...(align ? alignVal : {}),
      ...(noWrap ? noWrapVal : {}),
      ...(paragraph ? paragraphVal : {}),
    };
  };

  const getClass = () => {
    const classNameVal = className || "";
    const variantVal = bsClass && bsClass.length > 0 ? bsClass?.join(" ") : "";
    return `${classNameVal} ${variantVal}`;
  };

  // eslint-disable-next-line consistent-return
  const getElement = () => {
    switch (component) {
      case TypographyEnum.footer:
        return (
          <footer
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </footer>
        );
      case TypographyEnum.ul:
        return (
          <ul
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </ul>
        );
      case TypographyEnum.ol:
        return (
          <ol
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </ol>
        );
      case TypographyEnum.blockquote:
        return (
          <blockquote
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </blockquote>
        );
      case TypographyEnum.td:
        return (
          <td
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </td>
        );
      case TypographyEnum.dd:
        return (
          <dd
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </dd>
        );
      case TypographyEnum.dt:
        return (
          <dt
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </dt>
        );
      case TypographyEnum.li:
        return (
          <li
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </li>
        );
      case TypographyEnum.s:
        return (
          <s
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </s>
        );
      case TypographyEnum.em:
        return (
          <em
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </em>
        );
      case TypographyEnum.u:
        return (
          <u
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </u>
        );
      case TypographyEnum.code:
        return (
          <code
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </code>
        );
      case TypographyEnum.div:
        return (
          <div
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </div>
        );
      case TypographyEnum.mark:
        return (
          <mark
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </mark>
        );
      case TypographyEnum.ins:
        return (
          <ins
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </ins>
        );
      case TypographyEnum.b:
        return (
          <b
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </b>
        );
      case TypographyEnum.strong:
        return (
          <strong
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </strong>
        );
      case TypographyEnum.small:
        return (
          <small
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </small>
        );
      case TypographyEnum.u:
        return (
          <u
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </u>
        );
      case TypographyEnum.del:
        return (
          <del
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </del>
        );
      case TypographyEnum.h1:
        return (
          <h1
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </h1>
        );
      case TypographyEnum.h2:
        return (
          <h2
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </h2>
        );
      case TypographyEnum.h3:
        return (
          <h3
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </h3>
        );
      case TypographyEnum.h4:
        return (
          <h4
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </h4>
        );
      case TypographyEnum.h5:
        return (
          <h5
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </h5>
        );
      case TypographyEnum.h6:
        return (
          <h6
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </h6>
        );
      case TypographyEnum.p:
        return (
          <p
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </p>
        );
      case TypographyEnum.span:
        return (
          <span
            onClick={() => {
              if (onClick) {
                onClick();
              }
            }}
            style={getStyle()}
            className={getClass()}
          >
            {children}
          </span>
        );
    }
  };

  return getElement();
};
export default Typography;
