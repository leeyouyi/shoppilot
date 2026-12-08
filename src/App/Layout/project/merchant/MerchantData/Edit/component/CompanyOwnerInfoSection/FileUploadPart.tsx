import CfForm from "components/CfForm";
import { Controller, FieldError, UseFormReturn } from "react-hook-form";
import { getErrorHelperText } from "consts";
import { EnumCompanyOwnerInfoResult } from "features/api/merchantApi/type";
import DropFileUpload from "components/DropFileUpload";
import { MerchantForm } from "../../../type";
import nameCompanyOwnerInfoResult from "../../../Detail/component/CompanyOwnerInfoSection/consts";

interface FileUploadPartProps {
  formReturn: UseFormReturn<MerchantForm>;
}

/** 基本資料 - 編輯 - 店長與聯絡人資料 - 上傳檔案 */
const FileUploadPart = (props: FileUploadPartProps): JSX.Element => {
  const { formReturn } = props;
  const {
    control,
    getValues,
    formState: { errors },
  } = formReturn;
  const companyOwnerInfoResult = getValues("companyOwnerInfoResult");
  const errorsRoot = errors.companyOwnerInfoResult;

  return (
    <CfForm
      rows={[
        {
          fields: [
            {
              title: "店長名片(正反面)",
              child: (
                <Controller
                  control={control}
                  name={nameCompanyOwnerInfoResult(
                    EnumCompanyOwnerInfoResult.idUploadFile
                  )}
                  rules={{
                    validate: (v) =>
                      ((v || []) as unknown as File[]).length < 2
                        ? `請選擇 2 個檔案。`
                        : undefined,
                  }}
                  render={({ field }) => (
                    <DropFileUpload
                      accept=".png,.jepg,.jpg"
                      maxLength={2}
                      {...getErrorHelperText(
                        errorsRoot?.[
                          EnumCompanyOwnerInfoResult.idUploadFile
                        ] as unknown as FieldError
                      )}
                      {...field}
                      value={
                        companyOwnerInfoResult[
                          EnumCompanyOwnerInfoResult.idUploadFile
                        ] || []
                      }
                      onChange={({ value }) => field.onChange(value)}
                    >
                      僅能上傳檔檔格式為 *.png / jpeg / jpg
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
