import {
  forwardRef,
  ForwardedRef,
  useRef,
  MutableRefObject,
  ChangeEvent,
} from "react";
import Select, { SelectProps } from ".";

/** 取得 selected option, 並回傳 Array<value> */
const getSelectValues = (select: HTMLSelectElement) =>
  Array.from(select.selectedOptions, (option) => option.value);

export interface MultiSelectProps
  extends Omit<SelectProps, "value" | "onChange"> {
  /** value 改為 Array<string> */
  value?: Array<string>;
  /** onChange 多傳選到的 Array<string> */
  onChange?: (e: ChangeEvent<HTMLSelectElement>, value: Array<string>) => void;
}

/** 多重選擇器 */
const MultiSelect = forwardRef(
  (
    props: MultiSelectProps,
    ref: ForwardedRef<HTMLSelectElement>
  ): JSX.Element => {
    const { onChange, ...other } = props;

    const selectRef = useRef<HTMLSelectElement | null>(null);

    return (
      <Select
        ref={(newRef) => {
          selectRef.current = newRef;
          if (ref)
            // eslint-disable-next-line no-param-reassign
            (ref as MutableRefObject<HTMLSelectElement | null>).current =
              newRef;
        }}
        {...other}
        multiple
        onChange={(e: ChangeEvent<HTMLSelectElement>) => {
          if (onChange)
            onChange(
              e,
              selectRef.current ? getSelectValues(selectRef.current) : []
            );
        }}
      />
    );
  }
);

MultiSelect.displayName = "MultiSelect";
export default MultiSelect;
