import { AnchorHTMLAttributes } from "react";
import { classCombine } from "ui-kit/consts";

interface LinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> {
  maxlength?: number;
}

const Link = (props: LinkProps) => {
  const {
    target = "_blank",
    href,
    className,
    maxlength = 35,
    ...other
  } = props;

  return href ? (
    <a
      href={href}
      target={target}
      className={classCombine("btn-link", className)}
      {...other}
    >
      {href.length > maxlength ? `${href.substring(0, maxlength)}...` : href}
    </a>
  ) : (
    <> </>
  );
};
export default Link;
