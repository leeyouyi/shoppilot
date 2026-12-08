import { useEffect, useState } from "react";
import { useAppSelector } from "store/hooks";
import { selectLoadingCount } from "features/common/commonSlice";
import { Spinner } from "react-bootstrap";
import { isUndefined } from "ui-kit/consts";

interface LoadingMaskProps {
  top?: string | number;
  show?: boolean;
}
/** 讀取中的遮罩 */
const LoadingMask = (props: LoadingMaskProps) => {
  const { top, show } = props;
  const [scrollY, setScrollY] = useState(window.scrollY);
  const loadingCount = useAppSelector(selectLoadingCount);

  const updateScroll = () => {
    setScrollY(window.scrollY);
  };
  /** TODO: 將此邏輯放到使用的元件上 */
  const getDisplay = () => {
    if (!isUndefined(show)) {
      return show ? "flex" : "none";
    }
    return loadingCount > 0 ? "flex" : "none";
  };

  useEffect(() => {
    window.addEventListener("scroll", updateScroll);
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return (
    <div
      style={{
        display: getDisplay(),
        /** table會用到show 他需要100%  */
        height: show ? "100%" : `calc( 100vh + ${scrollY + 50}px )`,
        position: "absolute",
        zIndex: "4000",
        width: "100%",
        left: "0",
        top: "0",
        backgroundColor: "rgb(0 0 0 / 30%)",
      }}
    >
      <Spinner
        style={{
          width: "2.5rem",
          height: "2.5rem",
          position: "absolute",
          left: "50%",
          /** 有top吃TOP  */
          top: top || window.innerHeight / 2 + scrollY,
        }}
        animation="border"
        variant="primary"
      />
    </div>
  );
};

export default LoadingMask;
