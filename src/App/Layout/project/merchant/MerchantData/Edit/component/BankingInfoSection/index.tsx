import { UseFormReturn } from "react-hook-form";
import Accordion from "components/Accordion";
import FileUploadPart from "./FileUploadPart";
import BankingInfoPart from "./BankingInfoPart";
import { MerchantForm } from "../../../type";

interface BankingInfoSectionProps {
  formReturn: UseFormReturn<MerchantForm>;
}

/** 基本資料 - 變更收款帳戶 */
const BankingInfoSection = (props: BankingInfoSectionProps): JSX.Element => {
  const { formReturn } = props;

  return (
    <>
      <Accordion title="收款帳戶" icon={<i className="icon-pass-card" />}>
        <BankingInfoPart formReturn={formReturn} />
      </Accordion>
      <Accordion
        title="上傳檔案"
        subTitle="檔案大小限制1.5M以下"
        className="mt10"
        icon={<i className="icon-paperclip" />}
      >
        <FileUploadPart formReturn={formReturn} />
      </Accordion>
    </>
  );
};

export default BankingInfoSection;
