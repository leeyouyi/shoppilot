import { useEffect, useState } from "react";
import CfForm from "components/CfForm";
import Rim from "components/CfForm/Rim";
import Input from "components/Input";
import Radio from "components/Radio";
import TitleIcon from "components/TitleIcon";
import { ButtonGroup } from "react-bootstrap";
import { Controller, useForm } from "react-hook-form";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import DatePicker from "ui-kit/DatePicker/DatePicker";
import ButtonArea from "components/ButtonArea";
import { TableProps } from "components/Table/type";
import {
  useBatchReturnSubmissionMutation,
  useDownloadReturnListMutation,
  useQryOrdersReturnCancelReqMutation,
} from "features/api/transactionApi";
import Table from "components/Table";
import { combineDateTime } from "components/DateTimeRow/consts";
import { dateRangeValidate, getErrorHelperText } from "consts";
import useGetEnumOpTrs, {
  EnumGetEnum,
  EnumTransStatus,
} from "hooks/common/useGetEnumOpTrs";
import {
  EnumQryOrdersReturnCancelReqDetailResultList as EnumDetailList,
  EnumQryOrdersReturnCancelReqPara as EnumMaster,
  EnumQryOrdersReturnCancelReqResult as EnumDetail,
  IbatchReturnSubmissionPara,
} from "features/api/transactionApi/type";
import useNotify from "utils/useNotify";
import { useAppSelector } from "store/hooks";
import { selectLoginInfo } from "features/loginInfo/loginInfoSlice";
import { inputVal, isNull, isUndefined } from "ui-kit/consts";
import {
  RefundTransactionForm,
  nameMaster,
  useInitMaster,
  useInitDetail,
  IdetailList,
  RefundTransactionState,
  useInitTransPwd,
  EnumSubmitType,
} from "./init";
import { columns } from "./consts";
import SingleRefundDialog from "./components/SingleRefundDialog";
import RefunFailDialog from "./components/RefunFailDialog";
import RefundTransactionDialog from "./components/RefundTransactionDialog";
import { initRowDetail } from "./components/SingleRefundDialog/consts";

const RefundTransaction = (): JSX.Element => {
  const loginInfo = useAppSelector(selectLoginInfo);
  const { taxIdNumber } = loginInfo;
  const { showNotify } = useNotify();
  const [qryOrdersReturnCancelReq] = useQryOrdersReturnCancelReqMutation();
  const [batchReturnSubmission] = useBatchReturnSubmissionMutation();
  const [downloadReturnList] = useDownloadReturnListMutation();
  const transStatus = useGetEnumOpTrs(EnumGetEnum.退貨申請);

  const initMaster = useInitMaster();
  const initDetail = useInitDetail();
  const initTransPwd = useInitTransPwd();
  // #region useForm系列
  const formReturn = useForm<RefundTransactionForm>({
    defaultValues: {
      master: initMaster,
      detail: initDetail,
      transPwd: initTransPwd,
      reportShow: false,
    },
  });
  const {
    control,
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
    trigger,
  } = formReturn;
  const errorsRoot = errors.master;
  const transPwd = watch("transPwd");
  const master = watch("master");
  const detail = watch("detail");
  // const reportShow = watch("reportShow");
  // #endregion useForm系列
  // console.log('master', master);

  const initState: RefundTransactionState = {
    showTable: false,
    showDialog: false,
    showConfirm: false,
    showErrorList: false,
    showTransaction: false,
    selecedData: { orderNo: "", processStatus: "" },
    errorList: { resultList: [], warningMessage: "" },
  };
  const [errorList, setErrorList] = useState(initState.errorList);
  const [showTable, setShowTable] = useState(initState.showTable);
  const [showDialog, setShowDialog] = useState(initState.showDialog);
  const [selecedData, setSelecedData] = useState(initState.selecedData);
  const [showErrorList, setShowErrorList] = useState(initState.showErrorList);
  // 退貨交易Dialog
  const [showTransactionDialog, setShowTransactionDialog] = useState(
    initState.showTransaction
  );
  const [submitType, setSubmitType] = useState(EnumSubmitType.handleSearch);
  const [rowData, setRowData] = useState(initRowDetail());

  /** 查詢 */
  const handleSearch = async (
    doLoading = true,
    page?: number,
    pageSize?: number
  ) => {
    // setValue("reportShow", false);
    const requestPage = {
      page: !isUndefined(page) ? page : master.page,
      pageSize: !isUndefined(pageSize) ? pageSize : master.pageSize,
    };
    // Table 下拉時，更新 pageSize
    setValue(nameMaster(EnumMaster.pageSize), requestPage.pageSize);

    const response = await qryOrdersReturnCancelReq({
      ...master,
      ...requestPage,
      [EnumMaster.taxIdNumber]: taxIdNumber,
      [EnumMaster.tradingDateStart]: combineDateTime(
        master[EnumMaster.tradingDateStart],
        "00",
        "00"
      ),
      [EnumMaster.tradingDateEnd]: combineDateTime(
        master[EnumMaster.tradingDateEnd],
        "23",
        "59"
      ),
      [EnumMaster.tradeHistoryDateStart]: combineDateTime(
        master[EnumMaster.tradeHistoryDateStart],
        "00",
        "00"
      ),
      [EnumMaster.tradeHistoryDateEnd]: combineDateTime(
        master[EnumMaster.tradeHistoryDateEnd],
        "23",
        "59"
      ),
    }).unwrap();
    if (doLoading) {
      // close loading
      // dispatch(closeLoading());
    }
    if (!response.data) {
      setValue("detail", initDetail);
      setShowTable(true);
      showNotify({
        header: "系統訊息",
        title: response.msg,
        type: "failure",
      });
      return;
    }
    if (response && response.data) {
      setValue("master", {
        ...master,
        page: response.data.page,
        totalCount: response.data.totalCount,
      });
      setValue("detail", {
        ...response.data,
        resultList: response.data.resultList.map((v, i) => ({
          ...v,
          id: String(i),
          selected:
            inputVal(v[EnumDetailList.processStatus]) !==
            EnumTransStatus.尚未退貨
              ? undefined
              : false,
        })),
      });
    }
    setShowTable(true);
  };

  /** 退貨API */
  const handleRefund = async (para: IbatchReturnSubmissionPara) => {
    const response = await batchReturnSubmission(para).unwrap();
    if (response && response.status === 0) {
      const { warningMessage } = response.data;
      const msgArr = warningMessage.split("<br>");
      showNotify({
        title: "系統提醒",
        message: warningMessage ? (
          <>
            <span style={{ color: "#cc3b45" }}>{msgArr[0]}</span>
            <br />
            <span style={{ color: "#cc3b45" }}>{msgArr[1]}</span>
            <br />
            <span style={{ color: "#cc3b45" }}>{msgArr[2]}</span>
          </>
        ) : (
          inputVal(response.msg)
        ),
        type: "success",
        delay: 5000,
      });
    } else {
      if (!isNull(response.data)) {
        // 給予資料
        setErrorList(response.data);
        // 打開清單
        setShowErrorList(true);
      }
      showNotify({
        title: "系統提醒",
        message: (
          <>
            <span>退貨失敗。</span>
            <br />
            {response.msg}
          </>
        ),
        type: "failure",
        delay: 3000,
      });
    }
    setShowDialog(false);
    setShowTransactionDialog(false);
    setValue("transPwd", initTransPwd);
    setRowData(initRowDetail);
    setSubmitType(EnumSubmitType.handleSearch);
    // setShowConfirm(false);

    // 更新table資料
    handleSearch();
  };

  /** 退貨密碼送出 */
  const handleTransPwd = async (sendData: IbatchReturnSubmissionPara) => {
    const { orderList, transPwd: sendTransPwdPwd } = sendData;
    /** 單筆 */
    if (rowData.amount !== "") {
      handleRefund({
        orderList: [
          {
            orderNo: inputVal(rowData.orderNo),
            amount: inputVal(rowData.amount),
            refundAmt: inputVal(rowData.returnedAmount),
            returnDescription: inputVal(rowData.returnDescription),
          },
        ],
        transPwd: sendTransPwdPwd,
      });
      /** 多筆 */
    } else {
      handleRefund({
        orderList,
        transPwd: sendTransPwdPwd,
      });
    }
  };
  /** form submit 判斷不同按鈕 */
  const handleBtnSubmit = () => {
    if (submitType === EnumSubmitType.handleSearch) {
      handleSearch();
    } else {
      handleTransPwd({
        orderList: detail[EnumDetail.resultList]
          .filter((v) => v.selected)
          .map((v) => ({
            orderNo: inputVal(v[EnumDetailList.orderNo]),
            amount: inputVal(v[EnumDetailList.amount]),
            refundAmt:
              inputVal(v[EnumDetailList.returnedAmount]) === ""
                ? "0"
                : inputVal(v[EnumDetailList.returnedAmount]),
          })),
        transPwd: transPwd.transactionPassword,
      });
    }
  };

  /** 報表下載按鈕 */
  // const handleDownload = () => {
  //   setValue("reportShow", !reportShow);
  // };

  /** 報表下載 */
  const handleExportReport = (reportType: string) => async () => {
    await downloadReturnList({
      tradingDateStart: combineDateTime(
        master[EnumMaster.tradingDateStart],
        "00",
        "00"
      ),
      tradingDateEnd: combineDateTime(
        master[EnumMaster.tradingDateEnd],
        "23",
        "59"
      ),
      tradeHistoryDateStart: combineDateTime(
        master[EnumMaster.tradeHistoryDateStart],
        "00",
        "00"
      ),
      tradeHistoryDateEnd: combineDateTime(
        master[EnumMaster.tradeHistoryDateEnd],
        "23",
        "59"
      ),
      orderNo: master[EnumMaster.orderNo],
      status: master[EnumMaster.status],
      authCode: master[EnumMaster.authCode],
      merchantOrderNo: master[EnumMaster.merchantOrderNo],
      reportType: reportType === "xlsx" ? 2 : 3,
    });
  };

  const renderCell: TableProps<IdetailList | undefined>["renderCell"] = (
    params
  ) => {
    const { field, value, row } = params;
    switch (field) {
      case EnumDetailList.orderNo: {
        return (
          <>
            {inputVal(value)}
            <br />
            <span className="badge badge-primary">
              {inputVal(row?.paymentTypeName)}
            </span>
          </>
        );
      }
      case "func":
        return (
          <ButtonGroup>
            <Button
              variant={ButtonVariantEnum.warning}
              startIcon={<i className="icon-ico-shortage" />}
              onClick={(e) => {
                e.stopPropagation();
                setSelecedData({
                  orderNo: inputVal(row?.[EnumDetailList.orderNo]),
                  processStatus: inputVal(row?.[EnumDetailList.processStatus]),
                });
                setShowDialog(true);
                // setValue("reportShow", false);
              }}
            >
              {inputVal(row?.[EnumDetailList.processStatus]) ===
              EnumTransStatus.退貨處理中
                ? "詳細資料"
                : "退貨/取消"}
            </Button>
          </ButtonGroup>
        );
      default:
        break;
    }
    return undefined;
  };

  // #region validate 擇一必填
  const requiredOneStr = !(
    master[EnumMaster.tradingDateStart] ||
    master[EnumMaster.tradingDateEnd] ||
    master[EnumMaster.orderNo]
  )
    ? "「訂單起、迄日」及「平台訂單編號」請擇一必填。"
    : undefined;
  const startEndError =
    (master[EnumMaster.tradingDateStart] ||
      master[EnumMaster.tradingDateEnd]) &&
    !(master[EnumMaster.tradingDateStart] && master[EnumMaster.tradingDateEnd])
      ? "請輸入完整的起、迄日期。"
      : undefined;

  useEffect(() => {
    trigger(nameMaster(EnumMaster.orderNo));
    trigger(nameMaster(EnumMaster.tradingDateStart));
    trigger(nameMaster(EnumMaster.tradingDateEnd));
  }, [
    master[EnumMaster.orderNo],
    master[EnumMaster.tradingDateStart],
    master[EnumMaster.tradingDateEnd],
  ]);
  // #endregion validate 擇一必填

  const handleDataChange: TableProps<IdetailList>["onDataChange"] = (
    rows,
    rowStart,
    rowEnd
  ) => {
    // 將selected 的資料帶到 details去
    setValue("detail", {
      page: detail[EnumDetail.page],
      pageSize: detail[EnumDetail.pageSize],
      totalCount: detail[EnumDetail.totalCount],
      resultList: detail.resultList.map((obj, idx) =>
        idx >= rowStart && idx <= rowEnd ? rows[idx - rowStart] : obj
      ),
    });
  };

  const handleReset = () => {
    setValue("detail", initDetail);
    setValue("master", initMaster);
    setErrorList(initState.errorList);
    setShowTable(initState.showTable);
    setShowDialog(initState.showDialog);
    // setShowConfirm(initState.showConfirm);
    setSelecedData(initState.selecedData);
    setShowTransactionDialog(initState.showTransaction);
    // setValue("reportShow", false);
  };

  return (
    <>
      <form onSubmit={handleSubmit(() => handleBtnSubmit())}>
        <TitleIcon
          icon={<i className="icon-ico-shortage" />}
          title="退貨申請"
        />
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
                              errorsRoot?.[EnumMaster.orderNo]
                            )}
                            {...register(nameMaster(EnumMaster.orderNo), {
                              validate: () => requiredOneStr,
                            })}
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
                        name={nameMaster(EnumMaster.tradingDateStart)}
                        control={control}
                        rules={{
                          validate: () =>
                            requiredOneStr ||
                            startEndError ||
                            dateRangeValidate(
                              master[EnumMaster.tradingDateStart],
                              master[EnumMaster.tradingDateEnd],
                              90
                            ),
                        }}
                        render={({ field }) => {
                          const date = field.value as unknown as Date;
                          return (
                            <DatePicker
                              {...getErrorHelperText(
                                errorsRoot?.[EnumMaster.tradingDateStart]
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
                        name={nameMaster(EnumMaster.tradingDateEnd)}
                        control={control}
                        rules={{
                          validate: () =>
                            dateRangeValidate(
                              master[EnumMaster.tradingDateStart],
                              master[EnumMaster.tradingDateEnd],
                              90
                            ) ||
                            requiredOneStr ||
                            startEndError,
                        }}
                        render={({ field }) => {
                          const date = field.value as unknown as Date;

                          return (
                            <DatePicker
                              {...getErrorHelperText(
                                errorsRoot?.[EnumMaster.tradingDateEnd]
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
                        name={nameMaster(EnumMaster.tradeHistoryDateStart)}
                        control={control}
                        render={({ field }) => {
                          const date = field.value as unknown as Date;
                          return (
                            <DatePicker
                              {...getErrorHelperText(
                                errorsRoot?.[EnumMaster.tradeHistoryDateStart]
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
                        name={nameMaster(EnumMaster.tradeHistoryDateEnd)}
                        control={control}
                        render={({ field }) => {
                          const date = field.value as unknown as Date;
                          return (
                            <DatePicker
                              {...getErrorHelperText(
                                errorsRoot?.[EnumMaster.tradeHistoryDateEnd]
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
                    title: "物流單號",
                    child: (
                      <Input
                        {...getErrorHelperText(
                          errorsRoot?.[EnumMaster.authCode]
                        )}
                        {...register(nameMaster(EnumMaster.authCode))}
                        placeholder="請輸入"
                      />
                    ),
                  },
                ],
              },
              {
                rowProps: { className: "gap" },
                fields: [
                  {
                    title: "商店訂單編號",
                    child: (
                      <Input
                        {...getErrorHelperText(
                          errorsRoot?.[EnumMaster.merchantOrderNo]
                        )}
                        {...register(nameMaster(EnumMaster.merchantOrderNo))}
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
                        {...register(nameMaster(EnumMaster.status))}
                        watchValue={() => {}}
                        value={String(master[EnumMaster.status])}
                        options={transStatus.options}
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
            onClick={() => handleReset()}
          >
            清除
          </Button>
          <Button
            type="submit"
            variant={ButtonVariantEnum.primary}
            startIcon={<i className="icon-Search" />}
            onClick={() => {
              setSubmitType(EnumSubmitType.handleSearch);
            }}
          >
            開始搜尋
          </Button>
        </ButtonArea>

        {/* 退貨需輸入操作密碼 */}
        <RefundTransactionDialog
          _show={[showTransactionDialog, setShowTransactionDialog]}
          formReturn={formReturn}
          onOkClick={() => {
            setSubmitType(EnumSubmitType.handleTransPwd);
            // 呼叫退貨API
          }}
          _submitType={[submitType, setSubmitType]}
        />
      </form>
      {showTable && (
        <>
          <TitleIcon
            icon={<i className="icon-search-form" />}
            title="結果清單"
            style={{ display: "flex" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flex: 1,
                paddingRight: "10px",
              }}
            >
              <Button
                disabled={
                  detail.resultList.filter((v) => v.selected).length <= 0
                }
                variant={ButtonVariantEnum.warning}
                startIcon={<i className="icon-ico-shortage" />}
                onClick={() => {
                  // setValue("reportShow", false);
                  setShowTransactionDialog(true);
                }}
              >
                退貨/取消
              </Button>

              <div
                style={{
                  position: "relative",
                }}
              >
                {/* todo */}
                {detail.resultList.length !== 0 && (
                  <Button
                    startIcon={<i className="icon-exit-up" />}
                    variant={ButtonVariantEnum.default}
                    onClick={handleExportReport("xlsx")}
                  >
                    報表下載
                  </Button>
                )}
                
              </div>
            </div>
          </TitleIcon>
          <Rim>
            <Table
              serverRender
              size="sm"
              data={detail.resultList}
              columns={columns}
              renderCell={renderCell}
              page={master[EnumMaster.page]}
              pageSize={master[EnumMaster.pageSize]}
              totalCount={master.totalCount}
              onDataChange={handleDataChange}
              onPageChange={async (page, pageSize) => {
                await handleSearch(false, page, pageSize);
              }}
              pageSizeOptions={[10, 25, 50, 100]}
            />
          </Rim>
        </>
      )}

      {/* 單筆退貨(會先顯示詳細資料) */}
      <SingleRefundDialog
        orderNo={selecedData.orderNo}
        processStatus={selecedData.processStatus}
        _show={[showDialog, setShowDialog]}
        _showDialog={[showTransactionDialog, setShowTransactionDialog]}
        _rowData={[rowData, setRowData]}
      />

      {showErrorList && (
        <RefunFailDialog
          data={errorList}
          _show={[showErrorList, setShowErrorList]}
        />
      )}
    </>
  );
};
export default RefundTransaction;
