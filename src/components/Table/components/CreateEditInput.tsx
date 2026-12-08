import { inputVal } from "ui-kit/consts";
import { Iobject } from "ui-kit/type";
import { ItableColumn } from "../type";

interface CreateEditInputProps<T> {
  row: T;
  column: ItableColumn;
  _row: [T[], React.Dispatch<React.SetStateAction<T[]>>];
}
const CreateEditInput = <T extends { id: string | number }>(
  props: CreateEditInputProps<T>
): JSX.Element | null => {
  const {
    row,
    column,
    _row: [,],
  } = props;
  const { field } = column;
  const val = inputVal((row as unknown as Iobject)[field]);

  return <span>{val}</span>;
};
export default CreateEditInput;
