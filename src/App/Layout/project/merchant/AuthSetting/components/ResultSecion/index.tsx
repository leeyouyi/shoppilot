import { UseFormReturn } from "react-hook-form";
import { TableProps } from "components/Table/type";
import Rim from "components/CfForm/Rim";
import Table from "components/Table";
import EpageType from "enum/EpageType";
import DetailIconButton from "components/IconButton/components/DetailIconButton";
import { DetailForm, Idetail } from "../../type";
import columns from "./consts";

export interface ResultSecionProps {
  formReturnDetail: UseFormReturn<DetailForm>;
  handleSearchRow: (toPage: EpageType, row: Idetail) => () => void;
  reloadSearch: () => Promise<boolean>;
}

/** 結果清單 */
const ResultSecion = (props: ResultSecionProps) => {
  const { formReturnDetail, handleSearchRow } = props;

  // #region formReturnDetail
  const { watch: watchDetail } = formReturnDetail;
  const detail = watchDetail("detail");
  // #endregion formReturnDetail

  const renderCell: TableProps<Idetail>["renderCell"] = (params) => {
    const { field, row } = params;

    switch (field) {
      case "func":
        return (
          <DetailIconButton onClick={handleSearchRow(EpageType.查看, row)} />
          // 20250414 禁用編輯
          // <EditIconButton onClick={handleSearchRow(EpageType.編輯, row)} />
        );
      default:
        break;
    }
    return undefined;
  };

  return (
    <>
      {/* <TitleIcon icon={<i className="icon-search-form" />} title="結果清單" /> */}
      <Rim>
        <Table
          size="sm"
          data={detail}
          columns={columns}
          renderCell={renderCell}
        />
      </Rim>
    </>
  );
};

export default ResultSecion;
