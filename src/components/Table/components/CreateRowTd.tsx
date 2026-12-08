import { ReactNode } from "react";
import Button from "ui-kit/Button";
import Checkbox from "ui-kit/Checkbox";
import { isUndefined } from "ui-kit/consts";
import { Iobject } from "ui-kit/type";
import { ItableColumn, RenderCellParam } from "../type";
import CreateEditInput from "./CreateEditInput";

interface CreateRowTdProps<T> {
  row: T;
  column: ItableColumn;
  rowIndex: number;
  selectedField: string;
  editField: string;
  itemNoField: string;
  _rows: [T[], React.Dispatch<React.SetStateAction<T[]>>];
  dataChangeTrigger: (
    newData: T[],
    updateRows: boolean,
    selectedRowIdx: number
  ) => void;
  renderCell?: (params: RenderCellParam<T>) => ReactNode | undefined;
  rowStart: number;
  selectedRef: React.MutableRefObject<(HTMLInputElement | null)[]> | undefined;
}

const CreateRowTd = <T extends { id: string | number }>(
  props: CreateRowTdProps<T>
): ReactNode => {
  const {
    row,
    column,
    selectedRef,
    rowIndex,
    selectedField,
    editField,
    itemNoField,
    _rows: [rows, setRows],
    dataChangeTrigger,
    renderCell,
    rowStart,
  } = props;
  const { field } = column;
  const selectedVal = (row as Iobject)[selectedField];
  const isEditVal = (row as Iobject)[editField];

  switch (field) {
    case selectedField:
      if (isUndefined(selectedVal)) {
        return <> </>;
      }
      return (
        // #region ROW的checkBox
        <Checkbox
          ref={(element) => {
            if (selectedRef) selectedRef.current[rowIndex] = element;
          }}
          className="checkbox"
          // 不加onclock log會報錯誤
          onChange={() => {}}
          onClick={(e) => {
            e.stopPropagation();
          }}
          checked={Boolean(selectedVal)}
          name={`check${rowIndex}`}
          label=""
        />
        // #endregion
      );

    case itemNoField:
      return <>{String((row as unknown as Iobject)[column.field])}</>;

    case editField:
      if (isUndefined(isEditVal)) {
        return <> </>;
      }
      return (
        <Button
          style={{ minWidth: "max-content" }}
          onClick={(e) => {
            e.stopPropagation();
            const newData = rows.map((obj, idx) => {
              return {
                ...obj,
                [editField]:
                  idx === rowIndex ? !isEditVal : (obj as Iobject)[editField],
              };
            });
            dataChangeTrigger(newData, true, rowIndex);
          }}
        >
          {isEditVal ? "儲存" : "編輯"}
        </Button>
      );
    default: {
      if (renderCell) {
        const temp = renderCell({
          field,
          value: (row as Iobject)[field] as string,
          row,
          column,
          rows,
          rowIndex: rowIndex + rowStart,
          onChange: ({ field: name, value }) => {
            setRows((prev) =>
              prev.map((obj, idx) =>
                idx === rowIndex ? { ...obj, [name]: value } : obj
              )
            );
          },
        });
        return (
          temp || (
            <CreateEditInput _row={[rows, setRows]} row={row} column={column} />
          )
        );
      }
      return (
        <CreateEditInput _row={[rows, setRows]} row={row} column={column} />
      );
    }
  }
};

export default CreateRowTd;
