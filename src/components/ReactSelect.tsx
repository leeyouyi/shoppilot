import { forwardRef } from "react";
import {
  Control,
  Controller,
  ControllerProps,
  FieldPath,
  FieldPathValue,
  FieldValues,
} from "react-hook-form";
import { GroupBase } from "react-select";
import TvReactSelect, {
  ReactSelectProps as TvReactSelectProps,
  ReactSelectRef,
} from "ui-kit/ReactSelect";
import { Ioption } from "ui-kit/type";

export interface ReactSelectProps<
  T extends Ioption,
  IsMulti extends boolean = false,
  Group extends GroupBase<T> = GroupBase<T>,
  K extends FieldValues = FieldValues
> extends Omit<TvReactSelectProps<T, IsMulti, Group>, "name"> {
  control: Control<FieldPathValue<FieldValues, FieldPath<FieldValues>>>;
  name: FieldPath<K>;
  rules?: ControllerProps<K, FieldPath<K>>["rules"];
  /** hook-form 必須啟用監聽，value 才會更新 */
  watchValue: () => void;
  /** hook-form 必須要知道 value，才能在指定位置加上 className: "active" */
  value: string;
}

/** react-select */
// const ReactSelect = forwardRef(
//   ReactSelectRef<
//     T extends Ioption,
//     IsMulti extends boolean = false,
//     Group extends GroupBase<T> = GroupBase<T>,
//     K extends FieldValues = FieldValues,
//   >(
//     props: ReactSelectProps<T, IsMulti, Group, K>,
//     ref: ReactSelectRef<T, IsMulti, Group>,
//   ): JSX.Element => {
//     const { control, name, rules, value, onChange, watchValue, ...other } =
//       props;
const ReactSelect = forwardRef<
  ReactSelectRef<Ioption, boolean, GroupBase<Ioption>>,
  ReactSelectProps<Ioption, boolean, GroupBase<Ioption>, FieldValues>
>((props, ref): JSX.Element => {
  const { control, name, rules, value, onChange, watchValue, ...other } = props;

  watchValue();

  return (
    <Controller
      key={value}
      control={control}
      name={name}
      rules={rules}
      render={({ field }) => (
        <TvReactSelect
          {...field}
          // eslint-disable-next-line @typescript-eslint/ban-ts-comment
          // @ts-ignore
          ref={ref}
          value={value}
          onChange={(newValue: any, actionMeta: any) => {
            field.onChange(newValue);
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            // @ts-ignore
            if (onChange) onChange(newValue, actionMeta);
          }}
          {...other}
        />
      )}
    />
  );
});

ReactSelect.displayName = "ReactSelect";
export default ReactSelect;
