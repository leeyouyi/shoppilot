import { FieldPath } from 'react-hook-form';
// import { EnumAddress } from 'components/AddressRow/init';
import { EnumCompanyOwnerInfoResult } from 'features/api/merchantApi/type';
import { MerchantForm } from '../../../type';

const nameCompanyOwnerInfoResult = (
  field: EnumCompanyOwnerInfoResult,
): FieldPath<MerchantForm> => `companyOwnerInfoResult.${field}`;
// export const nameCompanyOwnerInfoResultResidenceAddress = (
//   field: EnumAddress,
// ): FieldPath<MerchantForm> =>
//   `companyOwnerInfoResult.${EnumCompanyOwnerInfoResult.residenceAddress}.${field}`;
// #endregion IcompanyOwnerInfoResult

export default nameCompanyOwnerInfoResult;
