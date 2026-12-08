import Dialog from "components/Dialog";
import { getErrorHelperText } from "consts";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import InputPassword from "components/InputPassword";
import { FormVerify, FormVerifyEnum } from "enum/FormVerifyEnum";
import DivSX from "ui-kit/@emotion/DivSX";
import { RefundTransactionDialogProps, nameMaster } from "./init";
import { EnumSubmitType, EnumTransPwd, useInitTransPwd } from "../../init";

const RefundTransactionDialog = (
  props: RefundTransactionDialogProps
): JSX.Element => {
  const {
    _show: [show, setShow],
    formReturn,
    _submitType: [, setSubmitType],
  } = props;

  const {
    register,
    formState: { errors, isSubmitted },
    watch,
    setValue,
    trigger,
  } = formReturn;
  const errorsRoot = errors.transPwd;
  watch("transPwd");
  const initTransPwd = useInitTransPwd();

  return (
    <Dialog
      size="sm"
      onHide={() => {
        setShow(false);
      }}
      show={show}
      title="請輸入操作密碼"
      centered
      bodyClassName="ct"
      bottom={
        <>
          <Button
            startIcon={<i className="icon-cross" />}
            variant={ButtonVariantEnum.default}
            onClick={() => {
              setValue("transPwd", initTransPwd);
              setShow(false);
            }}
          >
            取消
          </Button>
          <Button
            startIcon={<i className="icon-check" />}
            variant={ButtonVariantEnum.warning}
            type="submit"
            onClick={() => {
              setSubmitType(EnumSubmitType.handleTransPwd);
            }}
          >
            確定
          </Button>
        </>
      }
    >
      <p>退貨取消後即無法再恢復。</p>
      <p>確定是否退貨？</p>
      <p className="text-muted small">Demo 操作密碼：0000</p>
      <DivSX>
        {show && (
          <InputPassword
            {...getErrorHelperText(errorsRoot?.transactionPassword)}
            {...register(nameMaster(EnumTransPwd.transactionPassword), {
              ...FormVerify[FormVerifyEnum.必填],
              // pattern: FormPatternVerify[FormPatternVerifyEnum.密碼規則],
              onChange: () =>
                isSubmitted &&
                trigger(nameMaster(EnumTransPwd.transactionPassword)),
            })}
            placeholder="請輸入操作密碼"
          />
        )}
      </DivSX>
    </Dialog>
  );
};

export default RefundTransactionDialog;
