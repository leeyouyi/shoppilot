import TitleIcon from "components/TitleIcon";
import CfForm from "components/CfForm";
import Rim from "components/CfForm/Rim";
import { EnumBankingInfo, IbankingInfo } from "features/api/merchantApi/type";

interface BankingInfoSectionProps {
  bankingInfo: IbankingInfo;
}

/** 基本資料 - 詳細資料 - 收款帳戶 */
const BankingInfoSection = (props: BankingInfoSectionProps): JSX.Element => {
  const { bankingInfo } = props;

  return (
    <>
      <TitleIcon icon={<i className="icon-pass-card" />} title="收款帳戶" />
      <Rim>
        <CfForm
          rows={[
            {
              fields: [
                {
                  title: "銀行名稱",
                  child: bankingInfo[EnumBankingInfo.bankName],
                },
                {
                  title: "分行名稱",
                  child: bankingInfo[EnumBankingInfo.bankBranchName],
                },
              ],
            },
            {
              fields: [
                {
                  title: "戶名",
                  child: bankingInfo[EnumBankingInfo.transferAccountName],
                },
                {
                  title: "帳戶號碼",
                  child: bankingInfo[EnumBankingInfo.transferAccountNo],
                },
              ],
            },
          ]}
        />
      </Rim>
    </>
  );
};

export default BankingInfoSection;
