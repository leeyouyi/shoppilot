import { ForwardedRef, forwardRef } from "react";
import DateEnum from "../enum";
import DatePicker, { DatePickerProps } from "../DatePicker";
import { ErrMsgEnum } from "../../config";
import { dateMaskTransfer } from "../consts";

export type TimePickerProps = DatePickerProps;

const TimePicker = forwardRef(
  (props: TimePickerProps, ref: ForwardedRef<HTMLInputElement>) => {
    const {
      value,
      dateFormat = DateEnum["HH:mm"],
      timeFormat = dateFormat,
      mask = dateMaskTransfer(timeFormat),
      ...other
    } = props;

    return (
      <DatePicker
        showTimeSelect
        showTimeSelectOnly
        invalidMsg={ErrMsgEnum.time}
        {...{ ref, value, dateFormat, timeFormat, mask, ...other }}
      />
    );
  }
);

export default TimePicker;
