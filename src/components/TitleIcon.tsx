import { HTMLAttributes, ReactNode } from "react";
import { classCombine } from "ui-kit/consts";

interface TitleIconProps
  extends Omit<HTMLAttributes<HTMLHeadingElement>, "title"> {
  /** 標題 icon */
  icon: ReactNode;
  /** 主標題 */
  title: React.ReactNode;
  /** 副標題 */
  subTitle?: string;
}

const TitleIcon = (props: TitleIconProps): JSX.Element => {
  const { icon, className, title, subTitle, children, ...other } = props;
  return (
    <h2 className={classCombine(`table-tit`, className)} {...other}>
      {icon}
      <span>
        {title}
        {subTitle && <small> {subTitle}</small>}
      </span>
      {children}
    </h2>
  );
};

export default TitleIcon;
