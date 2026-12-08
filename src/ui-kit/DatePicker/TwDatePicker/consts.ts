import { addYears, getYear, isValid, setYear } from 'date-fns';
import format from 'date-fns/format';
import { DATE_FORMAT } from 'ui-kit/config';
import { isNull, zeroFirst } from 'ui-kit/consts';
import { getCharStr, dateStrParse } from '../consts';
import DateEnum from '../enum';

/** 民國年日期 string 轉換成 Date */
export const parseDateTw =
  (dateFormat: string = DateEnum['民國 yyy/MM/dd']) =>
  (value = ''): Date | null => {
    const year = zeroFirst(
      Number(getCharStr(dateFormat, value, ['Y', 'y'])) + 1911,
      -4,
    );
    const month = getCharStr(dateFormat, value, ['M', 'm']);
    const date = getCharStr(dateFormat, value, ['D', 'd']);

    return dateStrParse(DateEnum['yyyy/MM/dd'])(`${year}/${month}/${date}`);
  };

/** Date 轉換成 民國年日期 string */
export const formatDateTw =
  (dateFormat: string = DateEnum['民國 yyy/MM/dd']) =>
  (val: Date | null = new Date()): string => {
    if (isNull(val) || !isValid(val)) return '';
    const dd = setYear(val, getYear(val) - 1911);
    return format(dd, dateFormat);
  };

/** 西元年 dateFormat 的字串轉為民國年 dateFormatP 字串 */
const dateToTw = (
  value: string,
  dateFormat = DATE_FORMAT,
  dateFormatP = DateEnum['民國 yyy/MM/dd'],
): string => {
  const d = dateStrParse(dateFormat)(value || '');
  return !isValid(d) || isNull(d)
    ? value
    : format(addYears(d, -1911), dateFormatP);
};

export const iso8601ToDateStr = (value: string): string => {
  const temp = new Date(value || '');
  return isValid(temp) ? format(temp, DATE_FORMAT) : '';
};

export const iso8601ToTw = (
  value: string,
  dateFormat = DateEnum['民國 yyy/MM/dd'],
): string => {
  const temp = new Date(value || '');
  return isValid(temp) ? format(addYears(temp, -1911), dateFormat) : '';
};

export default dateToTw;
