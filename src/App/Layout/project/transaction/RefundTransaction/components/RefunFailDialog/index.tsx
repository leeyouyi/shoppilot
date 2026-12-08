import Rim from "components/CfForm/Rim";
import Table from "components/Table";
import { IbatchReturnSubmissionResult } from "features/api/transactionApi/type";
import Dialog from "components/Dialog";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";

interface RefunFailDialogProps {
  data: IbatchReturnSubmissionResult;
  _show: [boolean, React.Dispatch<React.SetStateAction<boolean>>];
}
const RefunFailDialog = (props: RefunFailDialogProps) => {
  const {
    data,
    _show: [show, setShow],
  } = props;
  return (
    <Dialog
      size="lg"
      title="退貨失敗清單"
      show={show}
      onSubmit={() => {
        setShow(false);
      }}
      bottom={
        <Button
          type="submit"
          startIcon={<i className="icon-check" />}
          variant={ButtonVariantEnum.warning}
        >
          關閉視窗
        </Button>
      }
      onHide={() => {
        setShow(false);
      }}
    >
      <Rim>
        <Table
          data={data.resultList.map((v, i) => ({ ...v, id: i }))}
          columns={[
            { field: "itemNo", title: "項次" },
            { field: "orderNo", title: "訂單號碼" },
            { field: "responseCode", title: "錯誤代碼" },
          ]}
        />
      </Rim>
    </Dialog>
  );
};

export default RefunFailDialog;
