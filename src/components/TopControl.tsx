import { useEffect, useState } from "react";
import { classCombine } from "ui-kit/consts";

/** 移至頂端 */
export const scrollTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const TopControl = () => {
  const [fixBottom, setFixBottom] = useState(false);

  const handleScroll = () => setFixBottom(window.scrollY > 100);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      id="topcontrol"
      className={classCombine(`topcontrol`, fixBottom && "show")}
      aria-hidden="true"
      onClick={scrollTop}
    >
      <i className="icon-chevron-up" />
    </div>
  );
};

export default TopControl;
