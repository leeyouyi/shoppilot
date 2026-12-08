import { FieldPath } from 'react-hook-form';
import { EnumCompanyInfoResult } from 'features/api/merchantApi/type';
// import { EnumAddress } from 'components/AddressRow/init';
import { MerchantForm } from '../../../type';

const nameCompanyInfoResult = (
  field: EnumCompanyInfoResult,
): FieldPath<MerchantForm> => `companyInfoResult.${field}`;

// export const nameCompanyInfoResultBusinessAddress = (
//   field: EnumAddress,
// ): FieldPath<MerchantForm> =>
//   `companyInfoResult.${EnumCompanyInfoResult.companyBusinessAddress}.${field}`;
// export const nameCompanyInfoResultRegisterAddress = (
//   field: EnumAddress,
// ): FieldPath<MerchantForm> =>
//   `companyInfoResult.${EnumCompanyInfoResult.companyRegisterAddress}.${field}`;

export default nameCompanyInfoResult;
