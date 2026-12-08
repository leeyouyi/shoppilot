import Accordion from "components/Accordion";
import { UseFormReturn } from "react-hook-form";
import FileUploadPart from "./FileUploadPart";
import CompanyOwnerInfoPart from "./CompanyOwnerInfoPart";
import { MerchantForm } from "../../../type";

interface CompanyOwnerInfoSectionProps {
  formReturn: UseFormReturn<MerchantForm>;
}

/** 基本資料 - 編輯 - 店長與聯絡人資訊 */
const CompanyOwnerInfoSection = (
  props: CompanyOwnerInfoSectionProps
): JSX.Element => {
  const { formReturn } = props;

  return (
    <>
      <Accordion
        title="店長與聯絡人資訊"
        icon={<i className="icon-people" />}
      >
        <CompanyOwnerInfoPart formReturn={formReturn} />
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

export default CompanyOwnerInfoSection;
