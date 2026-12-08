import { useEffect, useState } from "react";
import styled, { CSSObject } from "@emotion/styled";
import { Col, Row } from "react-bootstrap";
import HelperText from "ui-kit/Form/HelperText";
import TwDatePicker, { TwDatePickerProps } from "../TwDatePicker";

const StyleRow = styled(Row)((props: { sx: TwDateRangePickerProps["sx"] }) => ({
  maxWidth: "500px",
  ...props.sx,
}));
const StyleCol = styled(Col)({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  padding: "0 5px !important",
});

export interface TwDateRangePickerProps
  extends Omit<TwDatePickerProps, "name" | "value" | "onChange" | "verifiers"> {
  /** startDate - name */
  startName: TwDatePickerProps["name"];
  /** endDate - name */
  endName: TwDatePickerProps["name"];
  /** startDate - value */
  startValue: TwDatePickerProps["value"];
  /** endDate - value */
  endValue: TwDatePickerProps["value"];
  /** onChange - 整合 startDate & endDate  */
  onChange: ({
    startName,
    startValue,
    endName,
    endValue,
  }: {
    /** startDate - name */
    startName?: string;
    /** endDate - name */
    startValue?: Date | null;
    /** startDate - value */
    endName?: string;
    /** endDate - value */
    endValue?: Date | null;
  }) => void;
  /** startDate - props */
  startPickerProps?: Omit<TwDatePickerProps, "name" | "value" | "onChange">;
  /** endDate - props */
  endPickerProps?: Omit<TwDatePickerProps, "name" | "value" | "onChange">;
  /** sx type 改為 emotion 的 CSSObject */
  sx?: CSSObject;
}

const DateRangePicker = (props: TwDateRangePickerProps) => {
  const {
    startName,
    endName,
    startValue,
    endValue,
    onChange,
    sx,
    error,
    helperText,
    verifyBeforeChange,
    onMsgChange,
    startPickerProps,
    endPickerProps,
    // 同時給 2 個 DatePicker 使用
    ...other
  } = props;

  const [message, setMessage] = useState("");

  // 起迄日期檢核
  useEffect(() => {
    if (startValue && endValue)
      setMessage(startValue > endValue ? "起始日期不得大於結束日期。" : "");
  }, [startValue, endValue]);

  // 整體 msg 的欄位 name 使用 startName + endName
  useEffect(() => {
    if (onMsgChange) onMsgChange({ name: startName + endName, value: message });
  }, [message]);

  const localError = message.length > 0 || error;
  const localHelperText = message || helperText;
  return (
    <>
      <StyleRow noGutters sx={sx}>
        <Col>
          <TwDatePicker
            name={startName}
            value={startValue}
            onChange={({ name, value }) => {
              if (onChange) onChange({ startName: name, startValue: value });
            }}
            selectsStart
            startDate={startValue}
            endDate={endValue}
            error={localError}
            {...{ verifyBeforeChange, ...other }}
            {...startPickerProps}
          />
        </Col>
        <StyleCol sm="auto">~</StyleCol>
        <Col>
          <TwDatePicker
            name={endName}
            value={endValue}
            onChange={({ name, value }) => {
              if (onChange) onChange({ endName: name, endValue: value });
            }}
            selectsEnd
            startDate={startValue}
            endDate={endValue}
            error={localError}
            {...{ verifyBeforeChange, ...other }}
            {...endPickerProps}
          />
        </Col>
      </StyleRow>
      <HelperText error={localError} helperText={localHelperText} />
    </>
  );
};

export default DateRangePicker;
