import Rim from "components/CfForm/Rim";
import Dialog, { DialogProps } from "components/Dialog";
import { IorderHistory } from "features/api/transactionApi/type";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";

interface HistoryDialogProps
  extends Omit<DialogProps, "title" | "children" | "footer"> {
  data: IorderHistory[];
  onHistory: (show: boolean) => void;
}

const HistoryDialog = (props: HistoryDialogProps) => {
  const { data, onHistory, ...other } = props;

  return (
    <>
      <Dialog
        size="xl"
        title="訂單歷程"
        bottom={
          <>
            <Button
              startIcon={<i className="icon-cross" />}
              variant={ButtonVariantEnum.default}
              onClick={() => onHistory(false)}
            >
              關閉
            </Button>
          </>
        }
        {...other}
      >
        <div className="has-scroll">
          <Rim className="hisrory">
            <div className="time-line-hold">
              <ul className="time-line-style">
                {data.map((item) => (
                  <li key={item.transactionId}>
                    <h6>{item.createAt}</h6>
                    <div className={!item.actionSuccess ? "isError" : ""}></div>
                    <ul>
                      <li>事件序號 : {item.transactionId}</li>
                      <li>事件別 : {item.typeName}</li>
                      <li>退款金額 : {item.refundAmount}</li>
                      <li>
                        事件代碼 :{" "}
                        {item.responseStatus + "-" + item.responseCode}
                      </li>
                      <li style={{ color: "red" }}>
                        結果說明 :{" "}
                        {item.actionSuccess
                          ? "成功"
                          : `失敗(${item.responseCodeDescription})`}
                      </li>
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </Rim>
        </div>
      </Dialog>
    </>
  );
};

export default HistoryDialog;
