import { useEffect } from "react";
import CfForm from "components/CfForm";
import Rim from "components/CfForm/Rim";
import Dialog from "components/Dialog";
import Input from "components/Input";
import { getErrorHelperText } from "consts";
import { FormVerify, FormVerifyEnum } from "enum/FormVerifyEnum";
import { useQueryReturnCancelDtlMutation } from "features/api/transactionApi";
import { EnumTransStatus } from "hooks/common/useGetEnumOpTrs";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import { inputVal } from "ui-kit/consts";
import useNotify from "utils/useNotify";
import { useForm } from "react-hook-form";
import { initMaster, initRowDetail, nameMaster } from "./consts";
import { EnumSingleRefundData } from "./enum";
import { DialogForm, RefundDetailDialogProps } from "./type";

/** 單筆資料退貨dialog */
const SingleRefundDialog = (props: RefundDetailDialogProps): JSX.Element => {
  const {
    processStatus,
    orderNo,
    _show: [show, setShow],
    _showDialog: [, setShowTransactionDialog],
    _rowData: [rowData, setRowData],
  } = props;
  const { showNotify } = useNotify();
  const [queryReturnCancelDtl] = useQueryReturnCancelDtlMutation();

  const formReturn = useForm<DialogForm>({
    defaultValues: {
      master: initMaster(),
    },
  });
  const {
    register,
    watch,
    getValues,
    handleSubmit,
    reset,
    formState: { errors },
  } = formReturn;
  const errorsRoot = errors.master;
  const { master } = getValues();
  watch("master");

  /** 關閉視窗 */
  const closeDialog = () => {
    setRowData(initRowDetail());
    setShow(false);
  };

  /** 取得頁面資料 */
  const getDetail = async () => {
    const response = await queryReturnCancelDtl(orderNo).unwrap();

    if (response.status === 0) {
      setRowData(response.data);
    } else {
      showNotify({
        title: response.msg,
        type: response.status === 0 ? "success" : "failure",
      });
      // 關閉視窗
      closeDialog();
    }
  };

  const amountValidate = () => {
    /** 訂單金額 */
    const nowAmount = Number(rowData.amount) || 0;
    /** 累計退款金額 */
    const totalReturnAmount = Math.abs(Number(rowData.totalReturnAmount)) || 0;
    /** 退貨金額 */
    const returnAmount = Number(master.returnAmount) || 0;
    if (returnAmount + totalReturnAmount > nowAmount) {
      return "累計退款金額+退款金額必須小於訂單金額";
    }
    return undefined;
  };

  useEffect(() => {
    if (show && orderNo !== "") {
      getDetail();
      reset();
    }
  }, [show, orderNo]);

  return (
    <>
      <Dialog
        onSubmit={handleSubmit(() => {
          // 打開確認視窗
          const mapData = {
            ...rowData,
            returnedAmount: master.returnAmount,
            returnDescription: master.returnDescription,
          };
          setRowData(mapData);
          setShowTransactionDialog(true);
        })}
        size="xl"
        onHide={() => {
          closeDialog();
        }}
        show={show}
        title="退貨訂單資料"
        centered
        bottom={
          <>
            <Button
              startIcon={<i className="icon-cross" />}
              variant={ButtonVariantEnum.default}
              onClick={() => {
                closeDialog();
              }}
            >
              取消
            </Button>

            {processStatus !== EnumTransStatus.退貨處理中 && (
              <Button
                type="submit"
                startIcon={<i className="icon-check" />}
                variant={ButtonVariantEnum.warning}
              >
                確認退貨
              </Button>
            )}
          </>
        }
      >
        <div className="has-scroll">
          <Rim>
            <CfForm
              rows={[
                {
                  fields: [
                    {
                      title: "訂單編號",
                      child: inputVal(rowData.orderNo),
                    },
                    {
                      title: "商店訂單編號",
                      child: inputVal(rowData.merchantOrderNo),
                    },
                    {
                      title: "付款方式",
                      child: inputVal(rowData.serviceItemName),
                    },
                  ],
                },
                {
                  fields: [
                    {
                      title: "訂單金額",
                      child: inputVal(rowData.amount),
                    },
                    {
                      title: "下單時間",
                      child: inputVal(rowData.createDate),
                    },
                    {
                      title: "申請退貨 IP 位置",
                      child: inputVal(rowData.clientIP),
                    },
                  ],
                },
                {
                  fields: [
                    {
                      title: "申請退貨日期	",
                      child: inputVal(rowData.refundDate),
                    },
                    {
                      title: "累計退款金額",
                      child: inputVal(rowData.totalReturnAmount),
                    },
                    {
                      title: "訂單狀態",
                      child: inputVal(rowData.orderStatusName),
                    },
                  ],
                },
                {
                  fields: [
                    {
                      title: "顧客姓名",
                      child: inputVal(rowData.consumerName),
                    },
                    {
                      title: "客戶端IP",
                      child: "-",
                    },
                    {
                      title: "顧客電話",
                      child: inputVal(rowData.consumerPhone),
                    },
                  ],
                },
                {
                  fields: [
                    {
                      title: "顧客 Email",
                      child: inputVal(rowData.consumerEmail),
                    },
                    {
                      title: "電子發票",
                      child: inputVal(rowData.cloudInvoice),
                    },
                    {
                      title: "訂購商品",
                      child: inputVal(rowData.description),
                    },
                  ],
                },
                {
                  fields: [
                    {
                      title: "備註1",
                      child: inputVal(rowData.memo1),
                    },
                    {
                      title: "備註2",
                      child: inputVal(rowData.memo2),
                    },
                    {
                      title: "退貨審核回覆",
                      // child: inputVal(rowData.returnAuditReply),
                      child: "",
                    },
                  ],
                },
              ]}
            />
            <CfForm
              rows={[
                {
                  fields: [
                    {
                      title: "退貨金額",
                      required: processStatus !== EnumTransStatus.退貨處理中,
                      child:
                        processStatus !== EnumTransStatus.退貨處理中 ? (
                          <Input
                            {...getErrorHelperText(errorsRoot?.returnAmount)}
                            {...register(
                              nameMaster(EnumSingleRefundData.returnAmount),
                              {
                                ...FormVerify[FormVerifyEnum.必填],
                                validate: () => amountValidate(),
                              }
                            )}
                            type="number"
                            placeholder="請輸入"
                          />
                        ) : (
                          <strong>{inputVal(rowData.returnAmount)}</strong>
                        ),
                    },
                  ],
                },
                {
                  fields: [
                    {
                      title: "退貨原因說明",
                      required: processStatus !== EnumTransStatus.退貨處理中,
                      child:
                        processStatus !== EnumTransStatus.退貨處理中 ? (
                          <Input
                            {...getErrorHelperText(
                              errorsRoot?.returnDescription
                            )}
                            {...register(
                              nameMaster(
                                EnumSingleRefundData.returnDescription
                              ),
                              FormVerify[FormVerifyEnum.必填]
                            )}
                            placeholder="請輸入"
                          />
                        ) : (
                          <strong>{inputVal(rowData.returnMemo)}</strong>
                        ),
                    },
                  ],
                },
              ]}
            />
          </Rim>
        </div>
      </Dialog>
      {/* 退貨需輸入操作密碼 */}

      {/* <RefundTransactionDialog
        _show={[showConfirm, setShowConfirm]}
        formReturn={indexFormReturn}
        onOkClick={
          () => setSubmitType(EnumSubmitType.handleTransPwd)
          // async () => {
          // // 呼叫退貨API
          // await handleRefund({
          //   orderList: [
          //     {
          //       orderNo,
          //       refundAmt: master.amount,
          //       amount: inputVal(detail.amount),
          //       // returnDescription: master.returnDescription,
          //     },
          //   ],
          //   transPwd: transPwd.transactionPassword,
          // });
          // setShowConfirm(false);
        }
        _submitType={[submitType, setSubmitType]}
      /> */}

      {/* <RefundConfirm
        _show={[showConfirm, setShowConfirm]}
        onOkClick={async () => {
          // 呼叫退貨API
          await handleRefund([
            {
              orderNo,
              refundAmt: master.amount,
              returnDescription: master.returnDescription,
            },
          ]);
          setShowConfirm(false);
        }}
      /> */}
    </>
  );
};
export default SingleRefundDialog;
