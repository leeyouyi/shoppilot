import { EnumBankingInfo } from 'features/api/merchantApi/type';
import { FieldPath } from 'react-hook-form';
import { MerchantForm } from '../../../type';

const nameBankingInfo = (field: EnumBankingInfo): FieldPath<MerchantForm> =>
  `bankingInfo.${field}`;

export default nameBankingInfo;
