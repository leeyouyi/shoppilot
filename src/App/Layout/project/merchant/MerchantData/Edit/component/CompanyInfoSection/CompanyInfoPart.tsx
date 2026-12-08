import CfForm from "components/CfForm";
import { UseFormReturn } from "react-hook-form";
import { getErrorHelperText } from "consts";
import Input from "components/Input";
import {
  FormPatternVerifyEnum,
  FormPatternVerify,
  FormVerifyEnum,
  FormVerify,
} from "enum/FormVerifyEnum";
import useGetMccCodeOpTrs from "hooks/common/useGetMccCodeOpTrs";
import useGetMccSubCodeOpTrs from "hooks/common/useGetMccSubCodeOpTrs";
// import AddressRow from 'components/AddressRow';
import { EnumCompanyInfoResult } from "features/api/merchantApi/type";
import ReactSelect from "components/ReactSelect";
import nameCompanyInfoResult from "../../../Detail/component/CompanyInfoSection/consts";
import { MerchantForm } from "../../../type";

interface CompanyInfoPartProps {
  formReturn: UseFormReturn<MerchantForm>;
}

/** 基本資料 - 編輯 - 公司資訊 - 公司資訊 */
const CompanyInfoPart = (props: CompanyInfoPartProps): JSX.Element => {
  // const { data } = useGetPostCodeQuery();

  const { formReturn } = props;
  const {
    control,
    register,
    watch,
    getValues,
    setValue,
    formState: { errors },
  } = formReturn;

  const errorsRoot = errors.companyInfoResult;

  // watch('companyInfoResult');
  const companyInfoResult = getValues("companyInfoResult");
  const mccOpTrs = useGetMccCodeOpTrs();
  const mccSubOpTrs = useGetMccSubCodeOpTrs(
    companyInfoResult[EnumCompanyInfoResult.businessType]
  );

  return (
    <CfForm
      rows={[
        {
          fields: [
            {
              required: true,
              title: "公司名稱",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyInfoResult.merchantName]
                  )}
                  {...register(
                    nameCompanyInfoResult(EnumCompanyInfoResult.merchantName),
                    FormVerify[FormVerifyEnum.必填]
                  )}
                />
              ),
            },
            {
              title: "公司英文名稱",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyInfoResult.merchantEnglishName]
                  )}
                  {...register(
                    nameCompanyInfoResult(
                      EnumCompanyInfoResult.merchantEnglishName
                    ),
                    {
                      pattern: FormPatternVerify[FormPatternVerifyEnum.英文],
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
              title: "品牌名稱",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyInfoResult.marketingName]
                  )}
                  {...register(
                    nameCompanyInfoResult(EnumCompanyInfoResult.marketingName),
                    FormVerify[FormVerifyEnum.必填]
                  )}
                />
              ),
            },
            {
              title: "客服電子郵件",
              child: (
                <Input
                  type="mail"
                  {...getErrorHelperText(
                    errorsRoot?.[
                      EnumCompanyInfoResult.customerServieEmailAddress
                    ]
                  )}
                  {...register(
                    nameCompanyInfoResult(
                      EnumCompanyInfoResult.customerServieEmailAddress
                    ),
                    {
                      pattern: FormPatternVerify[FormPatternVerifyEnum.EMAIL],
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
              title: "客服電話",
              child: (
                <Input
                  type="tel"
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyInfoResult.companyPhoneNumber]
                  )}
                  {...register(
                    nameCompanyInfoResult(
                      EnumCompanyInfoResult.companyPhoneNumber
                    ),
                    {
                      pattern: FormPatternVerify[FormPatternVerifyEnum.數字],
                    }
                  )}
                />
              ),
            },
            {
              title: "官網",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyInfoResult.webAddress]
                  )}
                  {...register(
                    nameCompanyInfoResult(EnumCompanyInfoResult.webAddress),
                    {
                      pattern: FormPatternVerify[FormPatternVerifyEnum.網址],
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
              title: "主要商品類別",
              child: (
                <ReactSelect
                  isSearchable
                  isClearable
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyInfoResult.businessType]
                  )}
                  control={control}
                  name={nameCompanyInfoResult(
                    EnumCompanyInfoResult.businessType
                  )}
                  rules={{
                    ...FormVerify[FormVerifyEnum.必填],
                    onChange: () => {
                      setValue(
                        nameCompanyInfoResult(
                          EnumCompanyInfoResult.businessSubType
                        ),
                        "" as never
                      );
                    },
                  }}
                  value={companyInfoResult[EnumCompanyInfoResult.businessType]}
                  watchValue={() =>
                    watch(
                      nameCompanyInfoResult(EnumCompanyInfoResult.businessType)
                    )
                  }
                  options={mccOpTrs.options}
                />
              ),
            },
            {
              required: true,
              title: "商品子類別",
              child: (
                <ReactSelect
                  isSearchable
                  isClearable
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyInfoResult.businessSubType]
                  )}
                  control={control}
                  name={nameCompanyInfoResult(
                    EnumCompanyInfoResult.businessSubType
                  )}
                  rules={FormVerify[FormVerifyEnum.必填]}
                  value={
                    companyInfoResult[EnumCompanyInfoResult.businessSubType]
                  }
                  watchValue={() =>
                    watch(
                      nameCompanyInfoResult(
                        EnumCompanyInfoResult.businessSubType
                      )
                    )
                  }
                  options={mccSubOpTrs.options}
                />
              ),
            },
          ],
        },
        {
          fields: [
            {
              required: true,
              title: "公司登記地址",
              child: "",
              // <AddressRow
              //   required
              //   formReturn={formReturn}
              //   data={
              //     companyInfoResult[
              //       EnumCompanyInfoResult.companyRegisterAddress
              //     ] || {}
              //   }
              //   nameTransFunc={nameCompanyInfoResultRegisterAddress}
              //   errorsAddress={errorsRegisterAddress}
              // />
            },
          ],
        },
        {
          fields: [
            {
              required: true,
              title: "營業地址",
              child: "",
              // <AddressRow
              //   required
              //   formReturn={formReturn}
              //   data={
              //     companyInfoResult[
              //       EnumCompanyInfoResult.companyBusinessAddress
              //     ] || {}
              //   }
              //   nameTransFunc={nameCompanyInfoResultBusinessAddress}
              //   errorsAddress={errorsBusinessAddress}
              // />
            },
          ],
        },
        {
          rowProps: { className: "gap" },
          fields: [
            {
              required: true,
              title: "電子郵件信箱",
              child: (
                <Input
                  type="mail"
                  placeholder="平台服務費發票收件信"
                  {...getErrorHelperText(
                    errorsRoot?.[EnumCompanyInfoResult.emailAddressForReceipt]
                  )}
                  {...register(
                    nameCompanyInfoResult(
                      EnumCompanyInfoResult.emailAddressForReceipt
                    ),
                    {
                      ...FormVerify[FormVerifyEnum.必填],
                      pattern: FormPatternVerify[FormPatternVerifyEnum.EMAIL],
                    }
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

export default CompanyInfoPart;
