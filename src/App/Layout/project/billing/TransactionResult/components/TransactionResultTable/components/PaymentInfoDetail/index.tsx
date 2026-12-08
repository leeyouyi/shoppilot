import Rim from "components/CfForm/Rim";
import Table from "components/Table";
import { DetailProps } from "./init";
import columns from "./consts";

const PaymentInfoDetail = (props: DetailProps): JSX.Element => {
  const { data, row, handleSearch } = props;

  return (
    <Rim>
      <Table
        serverRender
        size="sm"
        page={data.page}
        pageSize={10}
        totalCount={data.totalCount}
        data={data.resultList.map((v, i) => ({ ...v, id: String(i + 1) }))}
        columns={columns}
        onPageChange={async (page, newPageSize) => {
          await handleSearch(row, page, newPageSize);
        }}
      />
    </Rim>
  );
};

export default PaymentInfoDetail;
