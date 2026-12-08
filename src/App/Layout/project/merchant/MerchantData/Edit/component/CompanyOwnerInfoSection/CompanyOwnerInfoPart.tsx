import CfForm from "components/CfForm";
import { Controller, UseFormReturn } from "react-hook-form";
import { getErrorHelperText, getMaxMinDate } from "consts";
import Input from "components/Input";
import {
  FormPatternVerify,
  FormPatternVerifyEnum,
  FormVerify,
  FormVerifyEnum,
} from "enum/FormVerifyEnum";
// import AddressRow from 'components/AddressRow';
import DatePicker from "ui-kit/DatePicker/DatePicker";
import { EnumCompanyOwnerInfoResult } from "features/api/merchantApi/type";
import { MerchantForm } from "../../../type";
import nameCompanyOwnerInfoResult from "../../../Detail/component/CompanyOwnerInfoSection/consts";

interface CompanyInfoPartProps {
  formReturn: UseFormReturn<MerchantForm>;
}

/** 基本資料 - 編輯 - 店長與聯絡人資料 - 店長與聯絡人資料 */
const CompanyOwnerInfoPart = (props: CompanyInfoPartProps): JSX.Element => {
  const { formReturn } = props;
  const {
    control,
    register,
    watch,
    formState: { errors },
  } = formReturn;
  const errorsRoot = errors.companyOwnerInfoResult;

  watch("companyOwnerInfoResult");

  return (
    <CfForm
      rows={[
        {
          fields: [
            {
              required: true,
              title: "聯絡人電子郵件",
              child: (
                <Input
                  type="email"
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyOwnerInfoResult.businessEmail]
                  )}
                  {...register(
                    nameCompanyOwnerInfoResult(
                      EnumCompanyOwnerInfoResult.businessEmail
                    ),
                    {
                      pattern: FormPatternVerify[FormPatternVerifyEnum.EMAIL],
                    }
                  )}
                />
              ),
            },
            {
              required: true,
              title: "聯絡人電話",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyOwnerInfoResult.telphoneNumber]
                  )}
                  {...register(
                    nameCompanyOwnerInfoResult(
                      EnumCompanyOwnerInfoResult.telphoneNumber
                    ),
                    {
                      ...FormVerify[FormVerifyEnum.必填],
                      pattern: FormPatternVerify[FormPatternVerifyEnum.數字],
                    }
                  )}
                />
              ),
            },
          ],
        },
        {
          fields: [
            {
              required: true,
              title: "店長姓名",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyOwnerInfoResult.name]
                  )}
                  {...register(
                    nameCompanyOwnerInfoResult(EnumCompanyOwnerInfoResult.name),
                    FormVerify[FormVerifyEnum.必填]
                  )}
                />
              ),
            },
            {
              title: "店長到職日",
              child: (
                <Controller
                  control={control}
                  name="companyOwnerInfoResult.dateOfBirth"
                  render={({ field }) => (
                    <DatePicker
                      {...(!field.value && {
                        openToDate: new Date(1970, 0, 1),
                      })}
                      minDate={getMaxMinDate(-30)}
                      maxDate={getMaxMinDate(0)}
                      {...field}
                      onChange={({ value }) => field.onChange(value)}
                    />
                  )}
                />
              ),
            },
          ],
        },
        {
          rowProps: { className: "gap" },
          fields: [
            {
              title: "店長員工編號",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyOwnerInfoResult.idNumber]
                  )}
                  {...register(
                    nameCompanyOwnerInfoResult(
                      EnumCompanyOwnerInfoResult.idNumber
                    )
                  )}
                />
              ),
            },
          ],
        },
        {
          fields: [
            {
              required: true,
              title: "店長通訊地址",
              child: "",
              // <AddressRow
              //   required
              //   formReturn={formReturn}
              //   data={
              //     companyOwnerInfoResult[
              //       EnumCompanyOwnerInfoResult.residenceAddress
              //     ] || {}
              //   }
              //   nameTransFunc={nameCompanyOwnerInfoResultResidenceAddress}
              //   errorsAddress={errorsResidenceAddress}
              // />
            },
          ],
        },
      ]}
    />
  );
};
export default CompanyOwnerInfoPart;
