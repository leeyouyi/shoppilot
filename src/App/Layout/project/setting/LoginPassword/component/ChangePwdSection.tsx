import CfForm from "components/CfForm";
import InputPassword from "components/InputPassword";
import { getErrorHelperText } from "consts";
import {
  FormPatternVerify,
  FormPatternVerifyEnum,
  FormVerify,
  FormVerifyEnum,
} from "enum/FormVerifyEnum";
import { UseFormReturn } from "react-hook-form";
import DivSX from "ui-kit/@emotion/DivSX";
import { EnumChangePwdMaster, LoginPasswordFrom, nameMaster } from "../init";

interface ChangePwdSectionProps {
  formReturn: UseFormReturn<LoginPasswordFrom>;
}

/** 登入密碼 */
const ChangePwdSection = (props: ChangePwdSectionProps) => {
  const { formReturn } = props;
  const {
    watch,
    trigger,
    register,
    formState: { errors, isSubmitted },
  } = formReturn;
  const errorsRoot = errors.master;

  return (
    <CfForm
      className="mt20"
      rows={[
        {
          rowProps: {
            sx: {
              "& >.hd": {
                width: "25% !important",
              },
            },
          },
          fields: [
            {
              title: "輸入原密碼",
              child: (
                <DivSX sx={{ width: "80%" }}>
                  <InputPassword
                    {...getErrorHelperText(
                      errorsRoot?.[EnumChangePwdMaster.oldPassword]
                    )}
                    {...register(
                      nameMaster(EnumChangePwdMaster.oldPassword),
                      FormVerify[FormVerifyEnum.必填]
                    )}
                  />
                </DivSX>
              ),
            },
          ],
        },
        {
          rowProps: {
            sx: {
              "& >.hd": {
                width: "25% !important",
              },
            },
          },
          fields: [
            {
              title: "輸入新密碼",
              child: (
                <DivSX sx={{ width: "80%" }}>
                  <InputPassword
                    {...getErrorHelperText(
                      errorsRoot?.[EnumChangePwdMaster.newPassword]
                    )}
                    {...register(nameMaster(EnumChangePwdMaster.newPassword), {
                      ...FormVerify[FormVerifyEnum.必填],
                      pattern:
                        FormPatternVerify[FormPatternVerifyEnum.密碼規則],
                      onChange: () =>
                        isSubmitted &&
                        trigger(
                          nameMaster(EnumChangePwdMaster.confirmedNewPassword)
                        ),
                    })}
                  />
                </DivSX>
              ),
            },
          ],
        },
        {
          rowProps: {
            sx: {
              "& >.hd": {
                width: "25% !important",
              },
            },
          },
          fields: [
            {
              title: "再次輸入新密碼",
              child: (
                <DivSX sx={{ width: "80%" }}>
                  <InputPassword
                    {...getErrorHelperText(
                      errorsRoot?.[EnumChangePwdMaster.confirmedNewPassword]
                    )}
                    {...register(
                      nameMaster(EnumChangePwdMaster.confirmedNewPassword),
                      {
                        ...FormVerify[FormVerifyEnum.必填],
                        validate: (v) =>
                          watch(nameMaster(EnumChangePwdMaster.newPassword)) !==
                          v
                            ? "密碼不一致"
                            : undefined,
                      }
                    )}
                  />
                </DivSX>
              ),
            },
          ],
        },
      ]}
    />
  );
};

export default ChangePwdSection;
