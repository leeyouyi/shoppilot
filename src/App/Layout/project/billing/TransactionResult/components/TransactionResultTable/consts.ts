import { ItableColumn } from 'components/Table/type';
import { EnumSettlementBillsInquiryResultList } from 'features/api/billingApi/type';

const columns: ItableColumn[] = [
  {
    field: 'id',
    title: '項次',
  },
  {
    field: EnumSettlementBillsInquiryResultList.expectedAppropriateDate,
    title: '預計入帳日',
  },
  {
    field: EnumSettlementBillsInquiryResultList.serviceItemName,
    title: '付款方式',
  },
  {
    field: EnumSettlementBillsInquiryResultList.taxIdNumber,
    title: '商店統編',
  },

  {
    field: EnumSettlementBillsInquiryResultList.merchantName,
    title: '商店名稱',
  },
  {
    field: EnumSettlementBillsInquiryResultList.merchantAccount,
    title: '商店帳號',
  },
  {
    field: EnumSettlementBillsInquiryResultList.txAmt,
    title: '結算金額/筆數',
  },
  {
    field: EnumSettlementBillsInquiryResultList.refundTxAmt,
    title: '退貨扣款金額/筆數',
  },
  {
    field: EnumSettlementBillsInquiryResultList.transFee,
    title: '服務費',
  },

  {
    field: EnumSettlementBillsInquiryResultList.actualPay,
    title: '實際結算金額',
  },
  { field: 'func', title: '詳細資料' },
];

export default columns;
