import { ForwardedRef, forwardRef } from "react";
import { getYear } from "date-fns";
import DateEnum from "../../enum";
import DatePicker, { DatePickerProps } from "../../DatePicker";
import YearMonthHeader, {
  getYearsRangeOptions,
  YearMonthHeaderProps,
} from "../../component/YearMonthHeader";
import { dateMaskTransfer } from "../../consts";
import { formatDateTw, parseDateTw } from "../consts";
import { zeroFirst } from "../../../consts";

export const twDateFormat = DateEnum["民國 yyy/MM/dd"];

const twDateFormatter = (value: Date | null) =>
  !value ? twDateFormat : `民國 ${zeroFirst(getYear(value) - 1911, -3)}/MM/dd`;

export interface TwDatePickerProps extends DatePickerProps {
  /** 修改 type，以利 helpterText 顯示 */
  renderCustomHeader?(params: YearMonthHeaderProps): React.ReactNode;
  /** dateFormat 轉換器，民國年需將 yyy 指定成數字 */
  dateFormatter?(value: Date | null): string;
}

const TwDatePicker = forwardRef(
  (props: TwDatePickerProps, ref: ForwardedRef<HTMLInputElement>) => {
    const {
      name,
      value,
      dateFormat = twDateFormat,
      mask = dateMaskTransfer(dateFormat),
      onChange,
      minDate = new Date(1911, 0, 1),
      maxDate = new Date(getYear(new Date()) + 50, 0, 1),
      dateFormatter = twDateFormatter,
      parseFunc = parseDateTw(dateFormat),
      formatFunc = (d) => formatDateTw(dateFormat)(d),
      ...other
    } = props;

    return (
      <DatePicker
        // yyy 需改為指定年份，react-datepicker 自動轉換才不會出錯
        dateFormat={dateFormatter(value)}
        renderCustomHeader={(props2) => {
          return (
            <YearMonthHeader
              // date={value || new Date()}
              years={getYearsRangeOptions(
                minDate,
                maxDate,
                (str) => `民國 ${Number(str) - 1911} 年`
              )}
              {...{
                minDate,
                maxDate,
                ...props2,
              }}
            />
          );
        }}
        {...{
          ref,
          name,
          value,
          onChange,
          mask,
          minDate,
          maxDate,
          formatFunc,
          parseFunc,
          ...other,
        }}
      />
    );
  }
);

export default TwDatePicker;
