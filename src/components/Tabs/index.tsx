import { useEffect, useState } from "react";
import { TabContainerProps } from "react-bootstrap";

export interface ItabsData {
  /** 待辦事項數目 */
  todoCount?: number;
  /** 如果為 true，會有打勾icon */
  isDone?: boolean;
  /** 標題 */
  title: string;
  /** Tab Key */
  activeKey: string;
}

export interface TabsProps {
  data: ItabsData[];
  /** 預設打開的Tabs */
  defaultActiveKey?: TabContainerProps["defaultActiveKey"];
  /** 會顯示與data.activeKey對應的Tabs  */
  activeKey?: TabContainerProps["activeKey"];
  /** tabl切換時，回傳當前tab的KEY */
  onSelect?: (activeKey: string) => void;
}

const Tabs = (props: TabsProps): JSX.Element => {
  const { data, defaultActiveKey, activeKey, onSelect } = props;
  const [active, setActive] = useState(defaultActiveKey);

  useEffect(() => {
    if (onSelect) {
      setActive(activeKey);
    }
  }, [activeKey]);

  return (
    <div className="tab-fixed-top">
      <ul className="nav nav-tabs">
        {data.map((v, i) => {
          return (
            <li
              key={v.title + v.activeKey}
              onClick={() => {
                setActive(v.activeKey);
                if (onSelect) {
                  onSelect(v.activeKey);
                }
              }}
              role="presentation"
            >
              <a
                className={v.activeKey === active ? "active" : ""}
                // HashRouter 下不可使用 href="#..."，改以 button 語意處理
                role="tab"
                tabIndex={0}
                aria-controls={`tab-${i + 1}`}
              >
                {v.title}
                {(v.todoCount || v.isDone) && (
                  <span className={`badge ${v.isDone ? "done" : ""}`}>
                    {v.todoCount}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Tabs;
