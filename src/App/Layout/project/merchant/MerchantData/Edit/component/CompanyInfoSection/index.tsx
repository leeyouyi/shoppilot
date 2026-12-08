import Accordion from "components/Accordion";
import { UseFormReturn } from "react-hook-form";
import CompanyInfoPart from "./CompanyInfoPart";
import FileUploadPart from "./FileUploadPart";
import { MerchantForm } from "../../../type";

interface CompanyInfoSectionProps {
  formReturn: UseFormReturn<MerchantForm>;
}

/** 基本資料 - 編輯 - 公司資訊 */
const CompanyInfoSection = (props: CompanyInfoSectionProps): JSX.Element => {
  const { formReturn } = props;

  return (
    <>
      <Accordion
        title="公司資訊"
        subTitle="請填寫需要更新的項目"
        icon={<i className="icon-Vendor" />}
      >
        <CompanyInfoPart formReturn={formReturn} />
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

export default CompanyInfoSection;
