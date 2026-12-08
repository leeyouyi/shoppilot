import { useEffect } from "react";
import useGetPaymentTypesOpTrs from "hooks/common/useGetPaymentTypesOpTrs";
import useGetEnumOpTrs, { EnumGetEnum } from "hooks/common/useGetEnumOpTrs";
import { EnumQueryCreditCardTypeOrders } from "features/api/transactionApi/type";
import CfForm from "components/CfForm";
import Rim from "components/CfForm/Rim";
import { Controller, UseFormReturn } from "react-hook-form";
import { dateRangeValidate, getErrorHelperText } from "consts";
import DatePicker from "ui-kit/DatePicker/DatePicker";
import ReactSelect from "components/ReactSelect";
import {
  FormVerify,
  FormVerifyEnum,
} from "enum/FormVerifyEnum";
import Input from "components/Input";
import Radio from "components/Radio";
import { inputVal } from "ui-kit/consts";
import { nameMaster } from "../../consts";
import { MasterForm } from "../../type";
import useGetSalesChannelsOpTrs from "hooks/common/useGetSalesChannelsOpTrs";
import { useAppSelector } from "store/hooks";
import { selectUserInfo } from "features/user/userInfoSlice";

export interface QuerySectionProps {
  formReturn: UseFormReturn<MasterForm>;
}

/** 查詢條件 */
const QuerySection = (props: QuerySectionProps) => {
  const { taxIdNumber } = useAppSelector(selectUserInfo);
  /** 交易工具 */
  const paymentTypesOpTrs = useGetPaymentTypesOpTrs(true);
  /** 銷售通路 */
  const salesChannelsOpTrs = useGetSalesChannelsOpTrs(taxIdNumber);

  /** 訂單狀態 */
  const orderStatusOpTrs = useGetEnumOpTrs(EnumGetEnum.訂單查詢);

  // #region hook-form
  const { formReturn } = props;
  const {
    control,
    register,
    watch,
    formState: { errors },
    trigger,
  } = formReturn;

  const errorsRoot = errors.master;
  const master = watch("master");
  // #endregion hook-form

  // #region validate 擇一必填S
  const requiredOneStr = !(
    master[EnumQueryCreditCardTypeOrders.tradingDateStart] ||
    master[EnumQueryCreditCardTypeOrders.tradingDateEnd] ||
    master[EnumQueryCreditCardTypeOrders.orderNo]
  )
    ? "「訂單起、迄日」及「平台訂單編號」請擇一必填。"
    : undefined;
  const startEndError =
    (master[EnumQueryCreditCardTypeOrders.tradingDateStart] ||
      master[EnumQueryCreditCardTypeOrders.tradingDateEnd]) &&
    !(
      master[EnumQueryCreditCardTypeOrders.tradingDateStart] &&
      master[EnumQueryCreditCardTypeOrders.tradingDateEnd]
    )
      ? "請輸入完整的起、迄日期。"
      : undefined;

  useEffect(() => {
    trigger(nameMaster(EnumQueryCreditCardTypeOrders.orderNo));
    trigger(nameMaster(EnumQueryCreditCardTypeOrders.tradingDateStart));
    // trigger(nameMaster(EnumQueryCreditCardTypeOrders.tradingDateStartHour));
    trigger(nameMaster(EnumQueryCreditCardTypeOrders.tradingDateEnd));
    // trigger(nameMaster(EnumQueryCreditCardTypeOrders.tradingDateEndHour));
  }, [master[EnumQueryCreditCardTypeOrders.orderNo]]);
  // #endregion validate 擇一必填S

  return (
    <>
      <Rim className="mb-3">
        <CfForm
          rows={[
            {
              fields: [
                {
                  title: "平台訂單編號",
                  child: (
                    <div className="d-flex align-items-center w-100">
                      <div style={{ width: "40%" }}>
                        <Input
                          {...getErrorHelperText(
                            errorsRoot?.[EnumQueryCreditCardTypeOrders.orderNo]
                          )}
                          {...register(
                            nameMaster(EnumQueryCreditCardTypeOrders.orderNo),
                            {
                              validate: () => requiredOneStr,
                            }
                          )}
                          placeholder="請輸入"
                        />
                      </div>

                      <span
                        className="px-3"
                        style={{ color: "rgb(110, 124, 150)" }}
                      >
                        單一搜尋條件
                      </span>
                    </div>
                  ),
                },
              ],
            },
          ]}
        />
      </Rim>
      <Rim>
        <CfForm
          rows={[
            {
              fields: [
                {
                  title: "訂單起日",
                  child: (
                    <Controller
                      name={nameMaster(
                        EnumQueryCreditCardTypeOrders.tradingDateStart
                      )}
                      control={control}
                      rules={{
                        validate: () =>
                          requiredOneStr ||
                          startEndError ||
                          dateRangeValidate(
                            master[
                              EnumQueryCreditCardTypeOrders.tradingDateStart
                            ],
                            master[
                              EnumQueryCreditCardTypeOrders.tradingDateEnd
                            ],
                            90
                          ),
                      }}
                      render={({ field }) => {
                        const date = field.value as unknown as Date;
                        return (
                          <DatePicker
                            {...getErrorHelperText(
                              errorsRoot?.[
                                EnumQueryCreditCardTypeOrders.tradingDateStart
                              ]
                            )}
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
                  title: "訂單訖日",
                  child: (
                    <Controller
                      name={nameMaster(
                        EnumQueryCreditCardTypeOrders.tradingDateEnd
                      )}
                      control={control}
                      rules={{
                        validate: () =>
                          requiredOneStr ||
                          startEndError ||
                          dateRangeValidate(
                            master[
                              EnumQueryCreditCardTypeOrders.tradingDateStart
                            ],
                            master[
                              EnumQueryCreditCardTypeOrders.tradingDateEnd
                            ],
                            90
                          ),
                      }}
                      render={({ field }) => {
                        const date = field.value as unknown as Date;
                        return (
                          <DatePicker
                            {...getErrorHelperText(
                              errorsRoot?.[
                                EnumQueryCreditCardTypeOrders.tradingDateEnd
                              ]
                            )}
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
            {
              fields: [
                {
                  title: "異動日期起日",
                  child: (
                    <Controller
                      name={nameMaster(
                        EnumQueryCreditCardTypeOrders.tradeHistoryDateStart
                      )}
                      control={control}
                      render={({ field }) => {
                        const date = field.value as unknown as Date;
                        return (
                          <DatePicker
                            {...getErrorHelperText(
                              errorsRoot?.[
                                EnumQueryCreditCardTypeOrders
                                  .tradeHistoryDateStart
                              ]
                            )}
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
                  title: "異動日期迄日",
                  child: (
                    <Controller
                      name={nameMaster(
                        EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd
                      )}
                      control={control}
                      render={({ field }) => {
                        const date = field.value as unknown as Date;
                        return (
                          <DatePicker
                            {...getErrorHelperText(
                              errorsRoot?.[
                                EnumQueryCreditCardTypeOrders
                                  .tradeHistoryDateEnd
                              ]
                            )}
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
            {
              fields: [
                {
                  title: "商店訂單編號",
                  child: (
                    <Input
                      {...register(
                        nameMaster(
                          EnumQueryCreditCardTypeOrders.merchantOrderNo
                        )
                      )}
                      placeholder="請輸入"
                    />
                  ),
                },
                {
                  title: "付款方式",
                  child: (
                    <ReactSelect
                      control={control}
                      name={nameMaster(
                        EnumQueryCreditCardTypeOrders.serviceItem
                      )}
                      value={master[EnumQueryCreditCardTypeOrders.serviceItem]}
                      rules={FormVerify[FormVerifyEnum.必填]}
                      options={paymentTypesOpTrs.options}
                      {...getErrorHelperText(
                        errorsRoot?.[EnumQueryCreditCardTypeOrders.serviceItem]
                      )}
                      watchValue={() =>
                        watch(
                          nameMaster(EnumQueryCreditCardTypeOrders.serviceItem)
                        )
                      }
                    />
                  ),
                },
              ],
            },
            {
              fields: [
                {
                  title: "銷售通路",
                  child: (
                    <ReactSelect
                      control={control}
                      name={nameMaster(
                        EnumQueryCreditCardTypeOrders.salesChannel
                      )}
                      value={master[EnumQueryCreditCardTypeOrders.salesChannel]}
                      rules={FormVerify[FormVerifyEnum.必填]}
                      options={salesChannelsOpTrs.options}
                      {...getErrorHelperText(
                        errorsRoot?.[EnumQueryCreditCardTypeOrders.salesChannel]
                      )}
                      watchValue={() =>
                        watch(
                          nameMaster(EnumQueryCreditCardTypeOrders.salesChannel)
                        )
                      }
                    />
                  ),
                },
                {
                  title: "物流單號",
                  child: (
                    <Input
                      {...register(
                        nameMaster(EnumQueryCreditCardTypeOrders.authCode)
                      )}
                      placeholder="請輸入"
                    />
                  ),
                },
              ],
            },

            {
              fields: [
                {
                  title: "訂單狀態",
                  child: (
                    <Radio
                      {...getErrorHelperText(
                        errorsRoot?.[EnumQueryCreditCardTypeOrders.orderStatus]
                      )}
                      {...register(
                        nameMaster(EnumQueryCreditCardTypeOrders.orderStatus)
                      )}
                      watchValue={() => {
                        watch(
                          nameMaster(EnumQueryCreditCardTypeOrders.orderStatus)
                        );
                      }}
                      value={inputVal(
                        master[EnumQueryCreditCardTypeOrders.orderStatus]
                      )}
                      options={orderStatusOpTrs.options}
                    />
                  ),
                },
              ],
            },
          ]}
        />
      </Rim>
    </>
  );
};

export default QuerySection;
