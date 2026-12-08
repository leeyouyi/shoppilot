import { DragLayerMonitorProps } from "@minoru/react-dnd-treeview";
import DivSX from "ui-kit/@emotion/DivSX";
import TreeIcon from "./TypeIcon";

type Props<T> = {
  monitorProps: DragLayerMonitorProps<T>;
};

const DragPreviewSingle = <T,>(props: Props<T>) => {
  const {
    monitorProps: {
      item: { droppable = false, text },
    },
  } = props;

  return (
    <DivSX
      sx={{
        alignItems: "'center'",
        backgroundColor: "#1967d2",
        borderRadius: "4px",
        boxShadow:
          "0 12px 24px -6px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.08)",
        color: "#fff",
        display: "inline-grid",
        fontSize: "14px",
        gap: "8px",
        gridTemplateColumns: "auto auto",
        padding: "4px 8px",
        pointerEvents: "none",
      }}
    >
      <DivSX sx={{ display: "flex", alignItems: "center" }}>
        <TreeIcon droppable={droppable} />
      </DivSX>
      <DivSX sx={{ display: "flex", alignItems: "center" }}>{text}</DivSX>
    </DivSX>
  );
};

export default DragPreviewSingle;
