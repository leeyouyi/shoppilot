import CfForm from "components/CfForm";
import { Controller, FieldError, UseFormReturn } from "react-hook-form";
import { getErrorHelperText } from "consts";
import { EnumCompanyInfoResult } from "features/api/merchantApi/type";
import DropFileUpload from "components/DropFileUpload";
import { FormVerify, FormVerifyEnum } from "enum/FormVerifyEnum";
import { MerchantForm } from "../../../type";
import nameCompanyInfoResult from "../../../Detail/component/CompanyInfoSection/consts";

interface FileUploadPartProps {
  formReturn: UseFormReturn<MerchantForm>;
}

/** 基本資料 - 編輯 - 公司資訊 - 上傳檔案 */
const FileUploadPart = (props: FileUploadPartProps): JSX.Element => {
  const { formReturn } = props;
  const {
    watch,
    control,
    getValues,
    formState: { errors },
  } = formReturn;
  const errorsRoot = errors.companyInfoResult;

  watch(`companyInfoResult`);
  const companyInfoResult = getValues("companyInfoResult");

  return (
    <CfForm
      rows={[
        {
          fields: [
            {
              title: "公司登記文件",
              child: (
                <Controller
                  control={control}
                  name={nameCompanyInfoResult(
                    EnumCompanyInfoResult.registerUploadFile
                  )}
                  rules={{
                    validate: (v) =>
                      !((v || []) as unknown as File[]).length
                        ? FormVerify[FormVerifyEnum.必填][FormVerifyEnum.必填]
                        : undefined,
                  }}
                  render={({ field }) => (
                    <DropFileUpload
                      accept=".docx,.pdf,.png,.jepg,.jpg"
                      maxLength={4}
                      {...getErrorHelperText(
                        errorsRoot?.[
                          EnumCompanyInfoResult.registerUploadFile
                        ] as unknown as FieldError
                      )}
                      {...field}
                      value={
                        companyInfoResult[
                          EnumCompanyInfoResult.registerUploadFile
                        ] || []
                      }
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
        {
          fields: [
            {
              title: "商店形象照片",
              child: (
                <Controller
                  control={control}
                  name={nameCompanyInfoResult(
                    EnumCompanyInfoResult.logoUploadFile
                  )}
                  rules={{
                    validate: (v) =>
                      !((v || []) as unknown as File[]).length
                        ? FormVerify[FormVerifyEnum.必填][FormVerifyEnum.必填]
                        : undefined,
                  }}
                  render={({ field }) => (
                    <DropFileUpload
                      accept=".docx,.pdf,.png,.jepg,.jpg"
                      maxLength={2}
                      {...getErrorHelperText(
                        errorsRoot?.[
                          EnumCompanyInfoResult.logoUploadFile
                        ] as unknown as FieldError
                      )}
                      {...field}
                      value={
                        companyInfoResult[
                          EnumCompanyInfoResult.logoUploadFile
                        ] || []
                      }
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
