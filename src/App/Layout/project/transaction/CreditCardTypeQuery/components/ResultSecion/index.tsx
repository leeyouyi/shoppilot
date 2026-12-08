import { useState } from "react";
import {
  EnumGetOrderDetails,
  EnumGetOrderList,
  EnumQueryCreditCardTypeOrders,
  IgetOrderList,
  useInitGetOrderDetails,
} from "features/api/transactionApi/type";
import { useForm, UseFormReturn } from "react-hook-form";
import {
  useDownloadOrderListMutation,
  useGetOrderDetailMutation,
} from "features/api/transactionApi";
import { TableProps } from "components/Table/type";
import ButtonVariantEnum from "ui-kit/Button/enum";
import Button from "ui-kit/Button";
import TitleIcon from "components/TitleIcon";
import Rim from "components/CfForm/Rim";
import Table from "components/Table";
import { combineDateTime } from "components/DateTimeRow/consts";
import { columns } from "../../consts";
import { DetailForm, MasterForm, RowForm } from "../../type";
import EditDialog from "../EditDialog";
import HistoryDialog from "../HistoryDialog";

export interface ResultSecionProps {
  formReturn: UseFormReturn<MasterForm>;
  formReturnDetail: UseFormReturn<DetailForm>;
  handleSearch: (
    doLoading?: boolean,
    page?: number,
    pageSize?: number
  ) => (input: MasterForm) => void;
}

/** 結果清單 */
const ResultSecion = (props: ResultSecionProps) => {
  const { formReturn, formReturnDetail, handleSearch } = props;

  const [downloadOrderList] = useDownloadOrderListMutation();
  // #region state
  const [detailDlgShow, setDetailDlgShow] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  // #endregion state

  // #region formReturn
  const { handleSubmit, watch } = formReturn;
  const master = watch("master");
  // const reportShow = watch("reportShow");
  // #endregion formReturn

  // #region formReturnDetail
  const { getValues: getValuesDetail } = formReturnDetail;
  const detail = getValuesDetail("detail");
  // #endregion formReturnDetail

  // #region formReturnRow
  const initDetail = useInitGetOrderDetails();
  const formReturnRow = useForm<RowForm>({
    defaultValues: { rowDetail: initDetail, rowIdx: -1 },
  });
  const {
    getValues: getValuesRowDetail,
    setValue: setValueRowDetail,
    watch: watchRowDetail,
  } = formReturnRow;
  const rowDetail = watchRowDetail("rowDetail");
  const rowIdx = getValuesRowDetail("rowIdx");
  const rowOrdersDesc = getValuesRowDetail("rowOrdersDesc");
  // #endregion formReturnRow

  // 取得詳細資料
  const [getOrderDetailMutation] = useGetOrderDetailMutation();

  const handleGetOrderDetail =
    (idx: number, row?: IgetOrderList) =>
    async (e?: React.MouseEvent<HTMLElement, MouseEvent>) => {
      // setValue("reportShow", false);
      if (e && e.stopPropagation) e.stopPropagation();
      if (!(idx > -1 && detail[idx])) return;
      const response = await getOrderDetailMutation(
        detail[idx][EnumGetOrderDetails.orderNo]
      ).unwrap();
      setValueRowDetail("rowDetail", response.data);
      setValueRowDetail("rowIdx", idx);
      setValueRowDetail(
        "rowOrdersDesc",
        row?.[EnumGetOrderList.ordersDesc] ?? ""
      );

      setDetailDlgShow(true);
    };

  /** 報表下載按鈕 */
  // const handleDownload = () => {
  //   setValue("reportShow", !reportShow);
  // };

  /** 報表下載 */
  const handleExportReport = (reportType: string) => async () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { page, pageSize, totalCount, ...other } = master;
    await downloadOrderList({
      ...other,
      [EnumQueryCreditCardTypeOrders.tradingDateStart]: combineDateTime(
        other[EnumQueryCreditCardTypeOrders.tradingDateStart],
        "00",
        "00"
      ),
      [EnumQueryCreditCardTypeOrders.tradingDateEnd]: combineDateTime(
        other[EnumQueryCreditCardTypeOrders.tradingDateEnd],
        "23",
        "59"
      ),
      [EnumQueryCreditCardTypeOrders.tradeHistoryDateStart]: combineDateTime(
        other[EnumQueryCreditCardTypeOrders.tradeHistoryDateStart],
        "00",
        "00"
      ),
      [EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd]: combineDateTime(
        other[EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd],
        "23",
        "59"
      ),
      reportType: reportType === "xlsx" ? 2 : 3,
      isCreditCardType: true,
    });
  };

  // 歷程
  const handleHistory = (show: boolean) => {
    setShowHistory(show);
  };

  const renderCell: TableProps<IgetOrderList>["renderCell"] = (params) => {
    const { field, rowIndex, row } = params;
    switch (field) {
      case "func":
        // 20220713 未取授權 -1 移除明細按鈕
        return (
          String(row[EnumGetOrderList.status]) !== "-1" && (
            <Button
              variant={ButtonVariantEnum.icon}
              onClick={handleGetOrderDetail(rowIndex, row)}
            >
              <i className="icon-eye-2" />
            </Button>
          )
        );
      default:
        break;
    }
    return undefined;
  };

  return (
    <>
      <HistoryDialog
        show={showHistory}
        data={rowDetail[EnumGetOrderDetails.orderHistory] ?? []}
        onHistory={handleHistory}
        onHide={() => setShowHistory(false)}
      />
      <EditDialog
        show={detailDlgShow}
        onHide={() => setDetailDlgShow(false)}
        detail={detail}
        rowDetail={rowDetail}
        rowIdx={rowIdx}
        rowOrdersDesc={rowOrdersDesc}
        handleGetOrderDetail={handleGetOrderDetail}
        onHistory={handleHistory}
      />

      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <TitleIcon icon={<i className="icon-search-form" />} title="結果清單" />
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            marginBottom: "10px",
            paddingRight: "10px",
            position: "relative",
          }}
        >
          {detail.length !== 0 && (
            <Button
              startIcon={<i className="icon-exit-up" />}
              variant={ButtonVariantEnum.default}
              onClick={handleExportReport("xlsx")}
            >
              報表下載
            </Button>
          )}
          
        </div>
      </div>

      <Rim>
        <Table
          size="sm"
          data={detail}
          columns={columns}
          renderCell={renderCell}
          serverRender
          page={master[EnumQueryCreditCardTypeOrders.page]}
          pageSize={master[EnumQueryCreditCardTypeOrders.pageSize]}
          totalCount={master[EnumQueryCreditCardTypeOrders.totalCount]}
          onPageChange={async (page, pageSize) => {
            await handleSubmit(handleSearch(false, page, pageSize))();
          }}
        />
      </Rim>
    </>
  );
};

export default ResultSecion;
