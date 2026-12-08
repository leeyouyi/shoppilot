import { HTMLAttributes, useEffect, useState } from "react";
import { ButtonGroup } from "react-bootstrap";
import { classCombine } from "ui-kit/consts";

type BtnGroupFixBottomProps = HTMLAttributes<HTMLDivElement>;

/** ButtonGroup 在 window.scrollY > 100 時，會移至底下 fixed_bottom */
const BtnGroupFixBottom = (props: BtnGroupFixBottomProps) => {
  const { children, ...other } = props;
  const [fixBottom, setFixBottom] = useState(false);

  const handleScroll = () => setFixBottom(window.scrollY > 100);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="main-btn-group-hold" {...other}>
      <ButtonGroup
        className={classCombine("main-btn-group", fixBottom && "fixed_bottom")}
      >
        {children}
      </ButtonGroup>
    </div>
  );
};

export default BtnGroupFixBottom;
