import DropdownItem from "react-bootstrap/esm/DropdownItem";
import ButtonVariantEnum from "ui-kit/Button/enum";
import { DropdownButtonProps } from "ui-kit/DropdownButton";
import DropdownButton from "./DropdownButton";

export enum EnumReportType {
  "txt" = 0,
  "csv" = 1,
  "xlsx" = 2,
  "pdf" = 3,
  "docx" = 4,
}

interface DropdownExportProps extends Omit<DropdownButtonProps, "btnTitle"> {
  /** 主按鈕內容，可放入字串、HTML Tag、Icon，預設："下載檔案"，故改為非必填 */
  btnTitle?: string;
  /** 預設選項的 onClick 事件 */
  onExport?: (reportType: EnumReportType) => () => void;
}

/** 下載檔案 dropdown button */
const DropdownExport = (props: DropdownExportProps) => {
  const {
    btnTitle = "下載檔案",
    variant = ButtonVariantEnum["primary-line"],
    startIcon = <i className="icon-download" />,
    dropdownMenuProps,
    onExport,
    children = (
      <>
        <DropdownItem
          className="csv"
          onClick={onExport && onExport(EnumReportType.csv)}
        >
          CSV
        </DropdownItem>
        {/* <DropdownItem
          className="pdf"
          onClick={onExport && onExport(EnumReportType.pdf)}
        >
          PDF
        </DropdownItem> */}
        {/* <DropdownItem
          className="txt"
          onClick={onExport && onExport(EnumReportType.txt)}
        >
          TXT
        </DropdownItem> */}
        <DropdownItem
          className="xls"
          onClick={onExport && onExport(EnumReportType.xlsx)}
        >
          XLS
        </DropdownItem>
      </>
    ),
    ...other
  } = props;

  return (
    <DropdownButton
      dropdownMenuProps={{
        className: "download",
        alignRight: true,
        ...dropdownMenuProps,
      }}
      {...{
        btnTitle,
        variant,
        startIcon,
        ...other,
      }}
    >
      {children}
    </DropdownButton>
  );
};

export default DropdownExport;
