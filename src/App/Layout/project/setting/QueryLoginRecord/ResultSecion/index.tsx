import TitleIcon from "components/TitleIcon";
import Rim from "components/CfForm/Rim";
import Table from "components/Table";
import { ResultSecionProps } from "./init";
import { EnumMaster } from "../init";
import columns from "./consts";

const ResultSecion = (props: ResultSecionProps) => {
  const { formReturn, handleSearch } = props;
  const { watch, handleSubmit } = formReturn;
  const master = watch("master");
  const detail = watch("detail");

  return (
    <>
      <TitleIcon icon={<i className="icon-search-form" />} title="結果清單" />
      <Rim>
        <Table
          size="sm"
          data={detail}
          columns={columns}
          serverRender
          pageSizeOptions={[10, 30]}
          page={master[EnumMaster.page]}
          pageSize={master[EnumMaster.pageSize]}
          totalCount={master[EnumMaster.totalCount]}
          onPageChange={async (page, pageSize) => {
            await handleSubmit(handleSearch(page, pageSize))();
          }}
        />
      </Rim>
    </>
  );
};

export default ResultSecion;
