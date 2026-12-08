import { EnumPaymentType } from 'hooks/common/useGetPaymentTypesOpTrs';
import { UseFormReturn } from 'react-hook-form';
import { Idetail, TransactionResultForm } from '../../init';

export interface DetailProps {
  pageSize: number;
  data: Idetail;
  serviceItem: EnumPaymentType;
  formReturn: UseFormReturn<TransactionResultForm>;
  handleSearch: (
    doLoading?: boolean,
    page?: number,
    pageSize?: number,
  ) => (input: TransactionResultForm) => void;
}
export default DetailProps;
