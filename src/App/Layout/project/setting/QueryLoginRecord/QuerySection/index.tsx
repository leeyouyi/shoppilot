import CfForm from "components/CfForm";
import { IcfFormRow } from "components/CfForm/component/EditFormRows";
import Rim from "components/CfForm/Rim";
import { dateRangeValidate, getErrorHelperText } from "consts";
import DatePicker from "ui-kit/DatePicker/DatePicker";
import { Controller } from "react-hook-form";
import { QuerySectionProps } from "./init";
import { EnumMaster, nameMaster } from "../init";

const QuerySection = (props: QuerySectionProps) => {
  const { formReturn } = props;
  const {
    control,
    watch,
    formState: { errors },
  } = formReturn;

  const errorsRoot = errors.master;
  const master = watch("master");

  const startEndError =
    (master[EnumMaster.startDate] || master[EnumMaster.endDate]) &&
    !(master[EnumMaster.startDate] && master[EnumMaster.endDate])
      ? "請輸入完整的起、迄日期。"
      : undefined;

  const inputField: IcfFormRow[] = [
    {
      fields: [
        {
          title: "選取起日",
          child: (
            <Controller
              name={nameMaster(EnumMaster.startDate)}
              control={control}
              rules={{
                validate: () =>
                  startEndError ||
                  dateRangeValidate(
                    master[EnumMaster.startDate],
                    master[EnumMaster.endDate],
                    90
                  ),
              }}
              render={({ field }) => {
                const date = field.value as unknown as Date;
                return (
                  <DatePicker
                    {...getErrorHelperText(errorsRoot?.[EnumMaster.startDate])}
                    {...field}
                    value={date}
                    onChange={({ value }) => field.onChange(value)}
                  />
                );
              }}
            />
          ),
        },
        {
          title: "選取訖日",
          child: (
            <Controller
              name={nameMaster(EnumMaster.endDate)}
              control={control}
              rules={{
                validate: () =>
                  startEndError ||
                  dateRangeValidate(
                    master[EnumMaster.startDate],
                    master[EnumMaster.endDate],
                    90
                  ),
              }}
              render={({ field }) => {
                const date = field.value as unknown as Date;
                return (
                  <DatePicker
                    {...getErrorHelperText(errorsRoot?.[EnumMaster.endDate])}
                    {...field}
                    value={date}
                    onChange={({ value }) => field.onChange(value)}
                  />
                );
              }}
            />
          ),
        },
      ],
    },
  ];
  return (
    <Rim>
      <CfForm rows={inputField} />
    </Rim>
  );
};

export default QuerySection;
