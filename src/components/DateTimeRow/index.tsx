import { useEffect } from "react";
import {
  Controller,
  ControllerProps,
  FieldError,
  Path,
  UseFormReturn,
  UnPackAsyncDefaultValues,
  FieldValues,
} from "react-hook-form";
import { zeroFirst } from "ui-kit/consts";
import DatePicker from "ui-kit/DatePicker/DatePicker";
import { getErrorHelperText } from "consts";
import HelperText from "ui-kit/Form/HelperText";
import { FormVerify, FormVerifyEnum } from "enum/FormVerifyEnum";
import ReactSelect from "components/ReactSelect";

export interface DateTimeRowProps<T extends FieldValues> {
  required?: boolean;
  formReturn: UseFormReturn<T>;
  /** 日期 name */
  dateName: Path<UnPackAsyncDefaultValues<T>>;
  /** 日期 hook-form 錯誤訊息 */
  dateFieldError: FieldError | undefined;
  /** 日期 hour name */
  hourName: Path<UnPackAsyncDefaultValues<T>>;
  /** 日期 hour hook-form 錯誤訊息 */
  hourFieldError: FieldError | undefined;
  /** 分 minuate string (default: "00") */
  minuteStr?: string;
  /** rules of DatePicker && hour Select */
  rules?: ControllerProps<T>["rules"];
  /** date 或 hour 異動時觸發 */
  dateTimeEffect?: () => void;
}

/** Row of (日期 DatePicker + 小時 Select + 分 sting) */
const DateTimeRow = <T extends FieldValues>(
  props: DateTimeRowProps<T>
): JSX.Element => {
  const {
    required,
    formReturn,
    dateName,
    dateFieldError,
    hourFieldError,
    hourName,
    rules,
    minuteStr = "00",
    dateTimeEffect,
  } = props;
  const { watch, control, getValues, trigger } = formReturn;

  watch(dateName);
  watch(hourName);
  const dValue = getValues(dateName);
  const hValue = getValues(hourName);

  useEffect(() => {
    /** 觸發彼此的驗證 */
    trigger(dateName);
    trigger(hourName);

    /** 觸發額外事件 */
    if (dateTimeEffect) dateTimeEffect();
  }, [dValue, hValue]);

  const dateErr = getErrorHelperText(dateFieldError);
  const hourErr = getErrorHelperText(hourFieldError);
  return (
    <>
      <ul className="inline-table">
        <li>
          <Controller
            control={control}
            name={dateName}
            rules={{
              ...(required ? FormVerify[FormVerifyEnum.必填] : {}),
              ...rules,
            }}
            render={({ field }) => {
              const date = field.value as Date;
              return (
                <DatePicker
                  error={dateErr.error}
                  {...field}
                  value={date}
                  onChange={({ value }) => field.onChange(value)}
                />
              );
            }}
          />
        </li>
        <li style={{ width: "80px" }}>
          <ReactSelect
            error={hourErr.error}
            placeholder=""
            control={control}
            name={hourName}
            rules={{
              ...(required ? FormVerify[FormVerifyEnum.必填] : {}),
              ...rules,
              validate: {
                required: (v: any) =>
                  // 條件檢核要寫在 validate 裡
                  dValue && !v
                    ? FormVerify[FormVerifyEnum.必填][FormVerifyEnum.必填]
                    : undefined,
                ...rules?.validate,
              },
            }}
            value={String(hValue)}
            options={[...Array(24)].map((_, idx) => {
              const value = zeroFirst(idx, -2);
              return { value: String(value), label: value };
            })}
            watchValue={() => watch(hourName)}
          />
        </li>
        <li className="vmid pl-0" style={{ width: "40px" }}>
          ：{minuteStr}
        </li>
      </ul>
      <HelperText
        error={dateErr.error || hourErr.error}
        helperText={dateErr.helperText || hourErr.helperText}
      />
    </>
  );
};

export default DateTimeRow;
