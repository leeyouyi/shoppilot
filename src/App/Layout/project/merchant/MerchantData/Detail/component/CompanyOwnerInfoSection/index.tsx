import TitleIcon from "components/TitleIcon";
import CfForm from "components/CfForm";
import Rim from "components/CfForm/Rim";
import {
  EnumCompanyOwnerInfoResult,
  IcompanyOwnerInfoResult,
} from "features/api/merchantApi/type";

interface CompanyOwnerInfoSectionProps {
  companyOwnerInfoResult: IcompanyOwnerInfoResult;
}

/** 基本資料 - 詳細資料 - 店長 */
const CompanyOwnerInfoSection = (
  props: CompanyOwnerInfoSectionProps
): JSX.Element => {
  const { companyOwnerInfoResult } = props;

  return (
    <>
      <TitleIcon icon={<i className="icon-people" />} title="店長" />
      <Rim>
        <CfForm
          rows={[
            {
              fields: [
                {
                  title: "店長姓名",
                  child:
                    companyOwnerInfoResult[EnumCompanyOwnerInfoResult.name],
                },
                {
                  title: "店長手機",
                  child:
                    companyOwnerInfoResult[
                      EnumCompanyOwnerInfoResult.telphoneNumber
                    ],
                },
              ],
            },
            {
              fields: [
                {
                  title: "店長通訊地址",
                  child:
                    companyOwnerInfoResult[
                      EnumCompanyOwnerInfoResult.residenceAddress
                    ],
                },
              ],
            },
          ]}
        />
      </Rim>
    </>
  );
};

export default CompanyOwnerInfoSection;
