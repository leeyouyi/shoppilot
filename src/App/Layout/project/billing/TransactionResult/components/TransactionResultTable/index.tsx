import { useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "store/hooks";
import Rim from "components/CfForm/Rim";
import Dialog from "components/Dialog";
import Table from "components/Table";
import { TableProps } from "components/Table/type";
import TitleIcon from "components/TitleIcon";
import {
  useQueryPaymentInfoDetailMutation,
  useQueryPaymentInfoDetailReportMutation,
} from "features/api/billingApi";
import { EnumSettlementBillsInquiryResultList } from "features/api/billingApi/type";
import { closeLoading, showLoading } from "features/common/commonSlice";
import { selectUserInfo } from "features/user/userInfoSlice";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import { DetailProps } from "./type";
import PaymentInfoDetail from "./components/PaymentInfoDetail";
import { IdetailList } from "../../init";
import { Idetail, useInitDetail } from "./components/PaymentInfoDetail/init";
import columns from "./consts";

const TransactionResultTable = (props: DetailProps): JSX.Element => {
  const { data, pageSize, formReturn, handleSearch } = props;
  const dispatch = useAppDispatch();

  // API-詳細資料
  const [queryPaymentInfoDetail] = useQueryPaymentInfoDetailMutation();
  const [queryPaymentInfoDetailReport] =
    useQueryPaymentInfoDetailReportMutation();
  const { merchantName } = useAppSelector(selectUserInfo);
  const [showDialog, setShowDialog] = useState(false);
  const initDetail = useInitDetail();
  const [detail, setDetail] = useState(initDetail);
  const rowData = useRef<IdetailList>();
  const detailPage = useRef(0);
  const detailPageSize = useRef(10);

  const { handleSubmit } = formReturn;

  /** 詳細資料api */
  const getDetail = async (
    row: IdetailList,
    _detailPage = 0,
    _detailPageSize = 10
  ) => {
    dispatch(showLoading);
    detailPage.current = _detailPage;
    detailPageSize.current = _detailPageSize;
    const result = await queryPaymentInfoDetail({
      page: _detailPage,
      pageSize: _detailPageSize,
      serviceItem: row[EnumSettlementBillsInquiryResultList.serviceItem],
      expectedAppropriateDate:
        row[EnumSettlementBillsInquiryResultList.expectedAppropriateDate],
    }).unwrap();
    dispatch(closeLoading);

    if (result.status === 0) {
      const { detailList } = result.data.data;
      const { resultList, ...other } = detailList;
      const mapResultList = resultList.map((item, index) => ({
        ...item,
        id: String(index + 1),
      }));
      const mapData: Idetail = {
        ...other,
        resultList: mapResultList,
      };
      setDetail(mapData);
      setShowDialog(true);
    }
  };

  /** 報表下載 */
  const handleExportReport = (reportType: string) => async () => {
    if (rowData.current) {
      await queryPaymentInfoDetailReport({
        page: detailPage.current,
        pageSize: detailPageSize.current,
        serviceItem:
          rowData.current[EnumSettlementBillsInquiryResultList.serviceItem],
        expectedAppropriateDate:
          rowData.current[
            EnumSettlementBillsInquiryResultList.expectedAppropriateDate
          ],
        reportType: reportType === "xlsx" ? 2 : 3,
      });
      dispatch(closeLoading);
    }
  };

  const handleReset = () => {
    rowData.current = undefined;
    setShowDialog(false);
  };

  const renderCell: TableProps<IdetailList | undefined>["renderCell"] = (
    params
  ) => {
    const { field, value, row } = params;
    switch (field) {
      case "func":
        return (
          <Button
            variant={ButtonVariantEnum.icon}
            onClick={() => {
              if (row) {
                getDetail(row);
                rowData.current = row;
              }
            }}
          >
            <i className="icon-eye-2" />
          </Button>
        );

      case EnumSettlementBillsInquiryResultList.txAmt:
        return (
          <span>
            {value}/{row?.[EnumSettlementBillsInquiryResultList.txAmtCount]}
          </span>
        );

      case EnumSettlementBillsInquiryResultList.refundTxAmt:
        return (
          <span>
            {value}/
            {row?.[EnumSettlementBillsInquiryResultList.refundTxAmtCount]}
          </span>
        );
      default:
        break;
    }
    return undefined;
  };

  return (
    <>
      <Rim>
        <Table
          serverRender
          size="sm"
          page={data.page}
          pageSize={pageSize}
          totalCount={data.totalCount}
          data={data.resultList.map((v, i) => ({ ...v, id: String(i + 1) }))}
          columns={columns}
          renderCell={renderCell}
          onPageChange={async (page, newPageSize) => {
            await handleSubmit(handleSearch(true, page, newPageSize))();
          }}
        />
      </Rim>
      <Dialog
        size="xl"
        onHide={handleReset}
        show={showDialog}
        title="商店結算明細"
        bottom={
          <Button
            startIcon={<i className="icon-cross" />}
            variant={ButtonVariantEnum.default}
            onClick={handleReset}
          >
            取消
          </Button>
        }
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <TitleIcon
            icon={<i className="icon-Supplier-management" />}
            title={`${merchantName} 交易明細`}
          />
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              marginBottom: "10px",
              paddingRight: "10px",
              position: "relative",
            }}
          >
            <Button
              startIcon={<i className="icon-exit-up" />}
              variant={ButtonVariantEnum.default}
              onClick={handleExportReport("xlsx")}
            >
              報表下載
            </Button>
          </div>
        </div>

        <PaymentInfoDetail
          data={detail}
          row={rowData.current as IdetailList}
          handleSearch={getDetail}
        />
      </Dialog>
    </>
  );
};

export default TransactionResultTable;
