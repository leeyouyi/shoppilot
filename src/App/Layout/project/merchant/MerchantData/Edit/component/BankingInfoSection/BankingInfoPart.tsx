import CfForm from "components/CfForm";
import { UseFormReturn } from "react-hook-form";
import { FormVerify, FormVerifyEnum } from "enum/FormVerifyEnum";
import { getErrorHelperText } from "consts";
import Input from "components/Input";
import useGetBankOpTrs from "hooks/common/useGetBankOpTrs";
import useGetBranchBanksOpTrs from "hooks/common/useGetBranchBanksOpTrs";
import { EnumBankingInfo } from "features/api/merchantApi/type";
import ReactSelect from "components/ReactSelect";
import nameBankingInfo from "../../../Detail/component/BankingInfoSection/consts";
import { MerchantForm } from "../../../type";

interface BankingInfoSectionProps {
  formReturn: UseFormReturn<MerchantForm>;
}

/** 基本資料 - 變更收款帳戶 - 收款帳戶 */
const BankingInfoPart = (props: BankingInfoSectionProps): JSX.Element => {
  const { formReturn } = props;
  const {
    control,
    register,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = formReturn;

  watch("bankingInfo");
  const bankingInfo = getValues("bankingInfo");
  const bankOpTrs = useGetBankOpTrs();
  const branchBanksOpTrs = useGetBranchBanksOpTrs(
    bankingInfo[EnumBankingInfo.bankCode]
  );

  const errorsRoot = errors.bankingInfo;

  return (
    <CfForm
      rows={[
        {
          fields: [
            {
              required: true,
              title: "銀行名稱",
              child: (
                <ReactSelect
                  {...getErrorHelperText(
                    errorsRoot?.[EnumBankingInfo.bankCode]
                  )}
                  control={control}
                  name={nameBankingInfo(EnumBankingInfo.bankCode)}
                  rules={{
                    ...FormVerify[FormVerifyEnum.必填],
                    onChange: () => {
                      setValue(
                        nameBankingInfo(EnumBankingInfo.bankBranchCode),
                        "" as never
                      );
                    },
                  }}
                  value={bankingInfo[EnumBankingInfo.bankCode]}
                  watchValue={() =>
                    watch(nameBankingInfo(EnumBankingInfo.bankCode))
                  }
                  options={bankOpTrs.options}
                />
              ),
            },
            {
              required: true,
              title: "分行名稱",
              child: (
                <ReactSelect
                  {...getErrorHelperText(
                    errorsRoot?.[EnumBankingInfo.bankBranchCode]
                  )}
                  control={control}
                  name={nameBankingInfo(EnumBankingInfo.bankBranchCode)}
                  rules={FormVerify[FormVerifyEnum.必填]}
                  value={bankingInfo[EnumBankingInfo.bankBranchCode]}
                  watchValue={() =>
                    watch(nameBankingInfo(EnumBankingInfo.bankBranchCode))
                  }
                  options={branchBanksOpTrs.options}
                />
              ),
            },
          ],
        },
        {
          fields: [
            {
              required: true,
              title: "帳戶號碼",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumBankingInfo.transferAccountNo]
                  )}
                  {...register(
                    nameBankingInfo(EnumBankingInfo.transferAccountNo),
                    FormVerify[FormVerifyEnum.必填]
                  )}
                />
              ),
            },
            {
              title: "戶名",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumBankingInfo.transferAccountName]
                  )}
                  {...register(
                    nameBankingInfo(EnumBankingInfo.transferAccountName)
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
              required: true,
              title: "匯款戶統編",
              child: (
                <Input
                  {...getErrorHelperText(
                    errorsRoot?.[EnumBankingInfo.taxIdNumber]
                  )}
                  {...register(
                    nameBankingInfo(EnumBankingInfo.taxIdNumber),
                    FormVerify[FormVerifyEnum.必填]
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

export default BankingInfoPart;
