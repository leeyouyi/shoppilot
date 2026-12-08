import { useEffect, useState } from "react";
import ButtonArea from "components/ButtonArea";
import CfForm from "components/CfForm";
import Rim from "components/CfForm/Rim";
import TitleIcon from "components/TitleIcon";
import { getErrorHelperText } from "consts";
import { useQuerySettlementBillsInquiryMutation } from "features/api/billingApi";
import { Controller, useForm } from "react-hook-form";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import DatePicker from "ui-kit/DatePicker/DatePicker";
import { FormVerify, FormVerifyEnum } from "enum/FormVerifyEnum";
import { isUndefined } from "ui-kit/consts";
import { FIRST_PAGE } from "components/Table/consts";
import ReactSelect from "components/ReactSelect";
import DateEnum from "ui-kit/DatePicker/enum";
import { format } from "date-fns";
import { EnumQuerySettlementBillsInquiry as EnumMaster } from "features/api/billingApi/type";
import TransactionResultTable from "./components/TransactionResultTable";
import useGetPaymentTypesByMemberIdOpTrs from "hooks/common/useGetPaymentTypessByMemberIdOpTrs";
import {
  nameMaster,
  TransactionResultForm,
  useInitMaster,
  useInitDetail,
} from "./init";
import useNotify from "utils/useNotify";
import { useAppSelector } from "store/hooks";
import { selectLoginInfo } from "features/loginInfo/loginInfoSlice";

const TransactionResult = (): JSX.Element => {
  const { showNotify } = useNotify();
  // API-查詢
  const [querySettlementBillsInquiry] =
    useQuerySettlementBillsInquiryMutation();
  const loginInfo = useAppSelector(selectLoginInfo);
  const { memberId } = loginInfo;
  const paymentTypesOpTrs = useGetPaymentTypesByMemberIdOpTrs(memberId);

  const [showResult, setShowResult] = useState(false);

  const initMaster = useInitMaster();
  const initDetail = useInitDetail();
  const formReturn = useForm<TransactionResultForm>({
    defaultValues: {
      master: initMaster,
      detail: initDetail,
    },
  });
  const {
    control,
    watch,
    getValues,
    setValue,
    handleSubmit,
    formState: { errors },
  } = formReturn;

  const errorsRoot = errors.master;
  const { master, detail } = getValues();

  watch("master");
  watch("detail");

  const handleSearch =
    (doLoading = true, page?: number, pageSize?: number) =>
    async (input: TransactionResultForm) => {
      const { master: newMaster } = input;

      const response = await querySettlementBillsInquiry({
        page: !isUndefined(page) ? page : newMaster[EnumMaster.page],
        pageSize: !isUndefined(pageSize)
          ? pageSize
          : newMaster[EnumMaster.pageSize],
        serviceItem: master[EnumMaster.serviceItem],
        expectedAppropriateDateStart: format(
          master[EnumMaster.expectedAppropriateDateStart] as Date,
          DateEnum["yyyy/MM/dd"]
        ),
        expectedAppropriateDateEnd: format(
          master[EnumMaster.expectedAppropriateDateEnd] as Date,
          DateEnum["yyyy/MM/dd"]
        ),
      }).unwrap();

      if (doLoading) {
        // close loading
        // dispatch(closeLoading());
      }
      if (!response.data) {
        setValue("detail", initDetail);
        setShowResult(true);
        showNotify({
          header: "系統訊息",
          title: response.msg,
          type: "failure",
        });
        return;
      }
      const data = response.data
        ? {
            ...response.data,
            resultList: response.data?.resultList?.map((v, i) => ({
              ...v,
              id: i + 1,
            })),
          }
        : {
            page: FIRST_PAGE,
            resultList: [],
            totalCount: 0,
            totalPage: 10,
          };
      setValue("detail", data);
      setShowResult(true);
    };

  const handleClear = () => {
    setShowResult(false);
    setValue("detail", initDetail);
    setValue("master", initMaster);
  };

  useEffect(() => {
    // 當【付款方式】選項切換時，table隱藏(因為查覽單筆詳細資料會吃到頁面的付款方式欄位，不是由API提供的)
    setShowResult(false);
    setValue("detail", initDetail);
  }, [master[EnumMaster.serviceItem]]);

  return (
    <>
      <form
        onSubmit={handleSubmit(
          handleSearch(
            true,
            master[EnumMaster.page],
            master[EnumMaster.pageSize]
          )
        )}
      >
        <TitleIcon
          icon={<i className="icon-subsidy" />}
          title="對帳明細查詢"
        />
        <Rim>
          <CfForm
            rows={[
              {
                fields: [
                  {
                    title: "預計入帳日起",
                    child: (
                      <Controller
                        name={nameMaster(
                          EnumMaster.expectedAppropriateDateStart
                        )}
                        control={control}
                        render={({ field }) => {
                          const date = field.value as unknown as Date;
                          return (
                            <DatePicker
                              {...getErrorHelperText(
                                errorsRoot?.[
                                  EnumMaster.expectedAppropriateDateStart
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
                    title: "預計入帳日訖",
                    child: (
                      <Controller
                        name={nameMaster(EnumMaster.expectedAppropriateDateEnd)}
                        control={control}
                        render={({ field }) => {
                          const date = field.value as unknown as Date;

                          return (
                            <DatePicker
                              {...getErrorHelperText(
                                errorsRoot?.[
                                  EnumMaster.expectedAppropriateDateEnd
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
                rowProps: { className: "gap" },
                fields: [
                  {
                    title: "付款方式",
                    child: (
                      <ReactSelect
                        control={control}
                        name={nameMaster(EnumMaster.serviceItem)}
                        rules={FormVerify[FormVerifyEnum.必填]}
                        value={master[EnumMaster.serviceItem]}
                        {...getErrorHelperText(
                          errorsRoot?.[EnumMaster.serviceItem]
                        )}
                        watchValue={() => {
                          watch(nameMaster(EnumMaster.serviceItem));
                        }}
                        options={paymentTypesOpTrs.options}
                      />
                    ),
                  },
                ],
              },
            ]}
          />
        </Rim>
        <ButtonArea>
          <Button
            variant={ButtonVariantEnum.default}
            startIcon={<i className="icon-redo" />}
            onClick={() => {
              handleClear();
            }}
          >
            清除
          </Button>
          <Button
            type="submit"
            variant={ButtonVariantEnum.primary}
            startIcon={<i className="icon-Search" />}
          >
            開始搜尋
          </Button>
        </ButtonArea>
      </form>
      {showResult && (
        <>
          <TitleIcon
            icon={<i className="icon-search-form" />}
            title="結果清單"
          />

          <TransactionResultTable
            pageSize={master[EnumMaster.pageSize]}
            formReturn={formReturn}
            handleSearch={handleSearch}
            serviceItem={master[EnumMaster.serviceItem]}
            data={detail}
          />
        </>
      )}
    </>
  );
};

export default TransactionResult;
