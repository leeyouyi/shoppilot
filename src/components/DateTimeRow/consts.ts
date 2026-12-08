import { format } from "date-fns";
import { ErrMsgEnum } from "ui-kit/config";
import { isNull } from "ui-kit/consts";
import { dateRangeErr, dateStrParse } from "ui-kit/DatePicker/consts";
import DateEnum from "ui-kit/DatePicker/enum";

export const formatDate = (date: Date | null) => {
  if (isNull(date)) return "";
  return format(date as Date, DateEnum["yyyy/MM/dd"]);
};
/** 結合 Date & Time */
export const combineDateTime = (
  date: Date | null,
  time: string,
  minuteStr: string
) =>
  date && time
    ? `${format(date as Date, DateEnum["yyyy/MM/dd"])} ${time}:${minuteStr}`
    : "";

/** dateTime 起迄 validate */
const dateTimeRangeValidate = (
  startDate: Date | null,
  startHour: string,
  endDate: Date | null,
  endHour: string
): string | undefined => {
  if (startDate && startHour && endDate && endHour) {
    const dateStart = dateStrParse(DateEnum["yyyy/MM/dd HH:mm"])(
      combineDateTime(startDate, startHour, "00")
    );
    const dateEnd = dateStrParse(DateEnum["yyyy/MM/dd HH:mm"])(
      combineDateTime(endDate, endHour, "59")
    );

    if (isNull(dateEnd) || isNull(dateStart)) return ErrMsgEnum.date;
    return dateEnd > dateStart ? undefined : dateRangeErr;
  }
  return undefined;
};

export default dateTimeRangeValidate;
