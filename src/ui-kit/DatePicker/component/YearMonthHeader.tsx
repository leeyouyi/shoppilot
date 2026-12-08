import { useEffect, useState } from "react";
import { addMonths, getMonth, getYear, setMonth, setYear } from "date-fns";
import { ReactDatePickerCustomHeaderProps } from "react-datepicker";
import styled, { CSSObject } from "@emotion/styled";
import { Ioption } from "../../type";
import HelperText, { HelperTextProps } from "../../Form/HelperText";
import ReactSelect from "../../ReactSelect";
import { inputVal } from "../../consts";

/** range array */
export const range = (start: number, end?: number, step = 1) => {
  const output = [];
  let startTemp = start;
  let endTemp = end;
  if (typeof endTemp === "undefined") {
    startTemp = start;
    endTemp = 0;
  }
  for (let i = startTemp; i < endTemp; i += step) {
    output.push(String(i));
  }
  return output;
};

/** 取得年份 options */
export const getYearsRangeOptions = (
  minDate: Date,
  maxDate: Date,
  labelFunc = (str: string) => str
) =>
  range(getYear(minDate), getYear(maxDate) + 1, 1).map((value) => ({
    value: String(value),
    label: labelFunc(value),
  }));

const StyleButton = styled.button({
  padding: "1px 6px",
  borderWidth: "1px",
});

export interface YearMonthHeaderProps
  extends ReactDatePickerCustomHeaderProps,
    HelperTextProps {
  years?: Ioption[];
  minDate: Date;
  maxDate: Date;
  yearMenuStyle?: CSSObject;
  monthMenuStyle?: CSSObject;
}

const YearMonthHeader = (props: YearMonthHeaderProps): JSX.Element => {
  const {
    minDate,
    maxDate,
    years = getYearsRangeOptions(minDate, maxDate),
    date,
    changeYear,
    changeMonth,
    decreaseMonth,
    increaseMonth,
    prevMonthButtonDisabled,
    nextMonthButtonDisabled,
    error,
    helperText,
    yearMenuStyle,
    monthMenuStyle,
  } = props;

  const months = [
    "一月",
    "二月",
    "三月",
    "四月",
    "五月",
    "六月",
    "七月",
    "八月",
    "九月",
    "十月",
    "十一月",
    "十二月",
  ].map((label, idx) => ({ value: String(idx), label }));

  const [localDate, setLocalDate] = useState(date);
  const [localDateStr, setLocalDateStr] = useState(date.toDateString());

  // date 物件會一再被更新，故改為監聽 date.toDateString()
  useEffect(() => {
    setLocalDateStr(date.toDateString());
  }, [date]);
  useEffect(() => {
    setLocalDate(date);
  }, [localDateStr]);

  return (
    <>
      <HelperText error={error} helperText={helperText} />
      <div
        style={{
          margin: 10,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <StyleButton
          type="button"
          onClick={() => {
            setLocalDate(addMonths(localDate, -1));
            decreaseMonth();
          }}
          disabled={prevMonthButtonDisabled}
        >
          {"<"}
        </StyleButton>
        <ReactSelect
          className="MyDropdown"
          classNamePrefix="MyDropdown"
          onMenuOpen={() => {
            setTimeout(() => {
              const selectedEl = document.getElementsByClassName(
                "MyDropdown__option--is-selected"
              )[0];
              if (selectedEl) {
                selectedEl.scrollIntoView({
                  behavior: "smooth",
                  block: "nearest",
                  inline: "start",
                });
              }
            }, 15);
          }}
          menuPortalTarget={document.querySelector("body")}
          value={inputVal(getYear(localDate))}
          onChange={(newValue: any) => {
            setLocalDate(setYear(localDate, Number(newValue)));
            changeYear(Number(newValue));
          }}
          options={years}
          styles={{
            menuPortal: (base: any) => ({
              ...base,
              zIndex: 9999,
              ...yearMenuStyle,
            }),
          }}
        />
        {/* <select
          name=""
          value={getYear(date)}
          onChange={({ target: { value } }) => changeYear(Number(value))}
        >
          {years.map((obj) => (
            <option key={obj.value} value={obj.value}>
              {obj.label}
            </option>
          ))}
        </select> */}
        <ReactSelect
          className="MyDropdown"
          classNamePrefix="MyDropdown"
          onMenuOpen={() => {
            setTimeout(() => {
              const selectedEl = document.getElementsByClassName(
                "MyDropdown__option--is-selected"
              )[0];
              if (selectedEl) {
                selectedEl.scrollIntoView({
                  behavior: "smooth",
                  block: "nearest",
                  inline: "start",
                });
              }
            }, 15);
          }}
          menuPortalTarget={document.querySelector("body")}
          value={inputVal(getMonth(localDate))}
          onChange={(newValue: any) => {
            setLocalDate(setMonth(localDate, Number(newValue)));
            changeMonth(Number(newValue));
          }}
          options={months}
          styles={{
            menuPortal: (base: any) => ({
              ...base,
              zIndex: 9999,
              ...monthMenuStyle,
            }),
          }}
        />
        {/* <select
          name=""
          value={getMonth(date)}
          onChange={({ target: { value } }) => changeMonth(Number(value))}
        >
          {months.map((obj) => (
            <option key={obj.value} value={obj.value}>
              {obj.label}
            </option>
          ))}
        </select> */}
        <StyleButton
          type="button"
          onClick={() => {
            setLocalDate(addMonths(localDate, 1));
            increaseMonth();
          }}
          disabled={nextMonthButtonDisabled}
        >
          {">"}
        </StyleButton>
      </div>
    </>
  );
};

export default YearMonthHeader;
