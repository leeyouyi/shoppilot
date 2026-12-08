import { EnumSettlementBillsInquiryDetail } from 'features/api/billingApi/type';
import { ItableColumn } from 'components/Table/type';

const columns: ItableColumn[] = [
  {
    field: EnumSettlementBillsInquiryDetail.id,
    title: '項次',
  },
  {
    field: EnumSettlementBillsInquiryDetail.expectedAppropriateDate,
    title: '預計入帳日',
  },
  {
    field: EnumSettlementBillsInquiryDetail.orderNo,
    title: '訂單編號',
  },
  {
    field: EnumSettlementBillsInquiryDetail.orderSubNo,
    title: '子訂單編號',
  },
  {
    field: EnumSettlementBillsInquiryDetail.merchantAccount,
    title: '商店用戶編號',
  },
  {
    field: EnumSettlementBillsInquiryDetail.merchantName,
    title: '商店名稱',
  },
  {
    field: EnumSettlementBillsInquiryDetail.serviceItemName,
    title: '項目',
  },
  {
    field: EnumSettlementBillsInquiryDetail.refundTxAmt,
    title: '訂單退款總金額',
  },

  {
    field: EnumSettlementBillsInquiryDetail.txAmt,
    title: '結算金額',
  },
  {
    field: EnumSettlementBillsInquiryDetail.accountingDate,
    title: '結算日',
  },
  {
    field: EnumSettlementBillsInquiryDetail.transFee,
    title: '服務費',
  },
  {
    field: EnumSettlementBillsInquiryDetail.actualPay,
    title: '實際結算金額',
  },
];
export default columns;
