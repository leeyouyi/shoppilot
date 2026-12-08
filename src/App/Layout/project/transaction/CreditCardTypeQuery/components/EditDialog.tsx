import Dialog, { DialogProps } from "components/Dialog";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import Rim from "components/CfForm/Rim";
import CfForm from "components/CfForm";
import {
  EnumGetOrderDetails,
  IgetOrderDetails,
  IgetOrderList,
} from "features/api/transactionApi/type";

interface EditDialogProps
  extends Omit<DialogProps, "title" | "children" | "footer"> {
  detail: IgetOrderList[];
  rowDetail: IgetOrderDetails;
  rowIdx: number;
  rowOrdersDesc: string;
  handleGetOrderDetail: (
    idx: number,
    row?: IgetOrderList
  ) => (e?: React.MouseEvent<HTMLElement, MouseEvent>) => void;
  onHistory: (show: boolean) => void;
}

const EditDialog = (props: EditDialogProps) => {
  const {
    detail,
    rowDetail,
    rowIdx,
    onHide,
    handleGetOrderDetail,
    onHistory,
    ...other
  } = props;

  return (
    <Dialog
      size="xl"
      title="訂單明細"
      bottom={
        <>
          <Button
            startIcon={<i className="icon-cross" />}
            variant={ButtonVariantEnum.default}
            onClick={onHide}
          >
            取消
          </Button>
          <Button
            disabled={rowIdx === 0}
            className="float-left"
            startIcon={<i className="icon-arrow-left" />}
            variant={ButtonVariantEnum.primary}
            onClick={handleGetOrderDetail(
              rowIdx - 1,
              detail.find((_, index) => index === rowIdx - 1)
            )}
          >
            上一筆
          </Button>
          <Button
            disabled={rowIdx === detail.length - 1}
            className="float-right"
            startIcon={<i className="icon-arrow-right" />}
            variant={ButtonVariantEnum.primary}
            onClick={handleGetOrderDetail(
              rowIdx + 1,
              detail.find((_, index) => index === rowIdx + 1)
            )}
          >
            下一筆
          </Button>
        </>
      }
      {...{ onHide, ...other }}
    >
      <div className="has-scroll">
        <Rim>
          <CfForm
            rows={[
              {
                fields: [
                  {
                    title: "平台訂單編號",
                    child: rowDetail[EnumGetOrderDetails.orderNo],
                  },
                  {
                    title: "付款方式",
                    child: rowDetail[EnumGetOrderDetails.paymentType],
                  },
                  {
                    title: "下單時間",
                    child: rowDetail[EnumGetOrderDetails.createDate],
                  },
                ],
              },
              {
                fields: [
                  {
                    title: "商店代號",
                    child: rowDetail[EnumGetOrderDetails.memberId],
                  },
                  {
                    title: "訂單金額",
                    child: rowDetail[EnumGetOrderDetails.amount],
                  },
                  {
                    title: "訂單狀態",
                    child: (
                      <div className="d-flex align-items-center justify-content-between">
                        <span>{rowDetail[EnumGetOrderDetails.statusName]}</span>
                        {rowDetail[EnumGetOrderDetails.orderHistory].length >
                          0 && (
                          <Button
                            variant={ButtonVariantEnum.icon}
                            onClick={() => onHistory(true)}
                            aria-label="訂單歷程"
                          >
                            <i className="icon-link"></i>
                          </Button>
                        )}
                      </div>
                    ),
                  },
                ],
              },
              {
                fields: [
                  {
                    title: "商店訂單編號",
                    child: rowDetail[EnumGetOrderDetails.merchantOrderNo],
                  },
                  {
                    title: "幣別",
                    child: rowDetail[EnumGetOrderDetails.currency],
                  },
                  {
                    title: "付款完成時間",
                    child: rowDetail[EnumGetOrderDetails.captureDate],
                  },
                ],
              },
              {
                fields: [
                  {
                    title: "訂購商品",
                    child: rowDetail[EnumGetOrderDetails.ordersDesc],
                  },
                  {
                    title: "銷售通路",
                    child: rowDetail[EnumGetOrderDetails.transactionType],
                  },
                  {
                    title: "物流單號",
                    child: rowDetail[EnumGetOrderDetails.authCode],
                  },
                ],
              },
              {
                fields: [
                  {
                    title: "顧客姓名",
                    child: rowDetail[EnumGetOrderDetails.consumerName],
                  },
                  {
                    title: "顧客 Email",
                    child: rowDetail[EnumGetOrderDetails.consumerEmail],
                  },
                  {
                    title: "出貨狀態",
                    child: rowDetail[EnumGetOrderDetails.shipStatus],
                  },
                ],
              },
              {
                fields: [
                  {
                    title: "發票號碼",
                    child: rowDetail[EnumGetOrderDetails.cloudInvoice],
                  },
                  {
                    title: "累計退款金額",
                    child: rowDetail[EnumGetOrderDetails.totalRefundAmount],
                  },
                  {
                    title: "退貨申請日期",
                    child: rowDetail[EnumGetOrderDetails.refundDate],
                  },
                ],
              },
              {
                fields: [
                  {
                    title: "訂單備註",
                    child: rowDetail[EnumGetOrderDetails.memo1],
                  },
                ],
              },
            ]}
          />
        </Rim>
      </div>
    </Dialog>
  );
};

export default EditDialog;
