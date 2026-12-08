import CfForm from "components/CfForm";
import { Controller, FieldError, UseFormReturn } from "react-hook-form";
import { getErrorHelperText } from "consts";
import { EnumBankingInfo } from "features/api/merchantApi/type";
import { FormVerify, FormVerifyEnum } from "enum/FormVerifyEnum";
import DropFileUpload from "components/DropFileUpload";
import { MerchantForm } from "../../../type";
import nameBankingInfo from "../../../Detail/component/BankingInfoSection/consts";

interface FileUploadPartProps {
  formReturn: UseFormReturn<MerchantForm>;
}

/** 基本資料 - 變更收款帳戶 - 上傳檔案 */
const FileUploadPart = (props: FileUploadPartProps): JSX.Element => {
  const { formReturn } = props;
  const {
    control,
    getValues,
    formState: { errors },
  } = formReturn;
  const bankingInfo = getValues("bankingInfo");
  const errorsRoot = errors.bankingInfo;

  return (
    <CfForm
      rows={[
        {
          fields: [
            {
              title: "收款帳戶存摺影本",
              child: (
                <Controller
                  control={control}
                  name={nameBankingInfo(EnumBankingInfo.passbookCopy)}
                  rules={{
                    validate: (v) =>
                      !((v || []) as unknown as File[]).length
                        ? FormVerify[FormVerifyEnum.必填][FormVerifyEnum.必填]
                        : undefined,
                  }}
                  render={({ field }) => (
                    <DropFileUpload
                      accept=".docx,.pdf,.png,.jepg,.jpg"
                      maxLength={1}
                      {...getErrorHelperText(
                        errorsRoot?.[
                          EnumBankingInfo.passbookCopy
                        ] as unknown as FieldError
                      )}
                      {...field}
                      value={bankingInfo[EnumBankingInfo.passbookCopy] || []}
                      onChange={({ value }) => field.onChange(value)}
                    >
                      僅能上傳檔檔格式為 *.docx / pdf / png / jpeg / jpg
                    </DropFileUpload>
                  )}
                />
              ),
            },
          ],
        },
      ]}
    />
  );
};

export default FileUploadPart;
