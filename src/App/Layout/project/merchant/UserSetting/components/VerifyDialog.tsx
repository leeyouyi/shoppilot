import EapiUrl from "axios/EapiUrl";
import { MethodEnum } from "axios/type";
import useAxios from "axios/useAxios";
import Dialog from "components/Dialog";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import useNotify from "utils/useNotify";
import { Irow, RowForm } from "./Edit/type";
import { UseFormReturn } from "react-hook-form";

interface VerifyDialogProps {
  formReturnRow: UseFormReturn<RowForm>;
  show: boolean;
  onShow: (show: boolean) => void;
  email: string;
  onSuccess: () => void;
}
const VerifyDialog = (props: VerifyDialogProps): JSX.Element => {
  const { formReturnRow, show, onShow, email, onSuccess } = props;

  const { doAxios } = useAxios();
  const { apiNotify } = useNotify();

  const { watch } = formReturnRow;
  const row = watch("row");

  const handleSubmit = async () => {
    const response = await doAxios<Irow, { email: string }>(
      MethodEnum.post,
      EapiUrl.E29,
      { ...row, userId: row.userId.trim() }
    );
    apiNotify(response?.data, false);
    const { apiSuccess } = apiNotify(response?.data);
    if (apiSuccess) {
      onSuccess();
    }
  };

  return (
    <Dialog
      size="sm"
      onHide={() => {
        onShow(false);
      }}
      show={show}
      title="進行雙因子認證"
      centered
      bodyClassName="ct"
      bottom={
        <>
          <Button
            startIcon={<i className="icon-cross" />}
            variant={ButtonVariantEnum.default}
            onClick={() => {
              onShow(false);
            }}
          >
            取消
          </Button>
          <Button
            startIcon={<i className="icon-check" />}
            variant={ButtonVariantEnum.warning}
            onClick={handleSubmit}
          >
            確定
          </Button>
        </>
      }
    >
      <span>驗證碼將寄送到本次新增信箱</span>
      <br />
      <span
        style={{
          color: "#2277c7",
          textDecoration: "underline",
          fontSize: "20px",
        }}
      >
        {email}
      </span>
      {/* <br />
      <span>確認無誤後</span> */}
      <br />
      <p>進行點擊確認</p>
    </Dialog>
  );
};

export default VerifyDialog;
