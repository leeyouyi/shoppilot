import { getYear, getMonth, getDate, differenceInDays } from "date-fns";
import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";
import { isObject, isUndefined } from "ui-kit/consts";
import { HelperTextProps } from "ui-kit/Form/HelperText";

/** hook-form error to HelperTextProps */
export const getErrorHelperText = (
  err: FieldError | undefined
): HelperTextProps => ({
  error: (err?.message || "").length > 0,
  helperText: err?.message || "",
});

export type IobjFieldCountData = Merge<FieldError, FieldErrorsImpl> | undefined;

/** Field errors deep count */
export const fieldErrorCount = (data: IobjFieldCountData = {}) => {
  let count = 0;
  Object.keys(data).forEach((obj) => {
    const each = data[obj];
    if (isObject(each) && isUndefined(each.type)) {
      count += fieldErrorCount(each as IobjFieldCountData);
    } else count += 1;
  });
  return count;
};

/**
 * 回傳今天日期
 * @param range 與今天差距的天數
 * @returns
 */
export const getMaxMinDate = (range: number): Date => {
  const year = getYear(new Date());
  const month = getMonth(new Date());
  const day = getDate(new Date());
  return new Date(year, month, day + range);
};
/**
 * 回傳範圍日期錯誤字串
 * @param sDate 開始日期
 * @param eDate 結束日期
 * @param range 日期可容許間隔
 * @returns
 */
export const dateRangeValidate = (
  sDate: Date | null,
  eDate: Date | null,
  range: number
) => {
  if (sDate && eDate) {
    // 兩個日期的間格天數
    const differenceInDaysVal = Math.abs(differenceInDays(sDate, eDate));
    if (sDate > eDate) {
      return "起始日期不得大於結束日期。";
    }
    if (differenceInDaysVal >= range) {
      return `起訖日期範圍不可超過${range}天。`;
    }
  }
  return undefined;
};

export const emptyOptions = [{ value: "", label: "請選擇..." }];
