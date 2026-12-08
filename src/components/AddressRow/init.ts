// #region Iaddress
export enum EnumAddress {
  merchantAccount = 'merchantAccount',
  addressType = 'addressType',
  addressTypeName = 'addressTypeName',
  /** 郵遞區號 */
  zipCode = 'zipCode',
  /** 縣市 */
  city = 'city',
  /** 縣市 code */
  cityCode = 'cityCode',
  /** 鄉鎮市 */
  district = 'district',
  /** 鄉鎮市 code */
  townCode = 'townCode',
  address = 'address',
}

export interface Iaddress {
  [EnumAddress.merchantAccount]: string;
  [EnumAddress.addressType]: string;
  [EnumAddress.addressTypeName]: string;
  [EnumAddress.zipCode]: string;
  [EnumAddress.city]: string;
  [EnumAddress.cityCode]: string;
  [EnumAddress.district]: string;
  [EnumAddress.townCode]: string;
  [EnumAddress.address]: string;
}

export const useInitAddress = (): Iaddress => ({
  [EnumAddress.merchantAccount]: '',
  [EnumAddress.addressType]: '',
  [EnumAddress.addressTypeName]: '',
  [EnumAddress.zipCode]: '',
  [EnumAddress.city]: '',
  [EnumAddress.cityCode]: '',
  [EnumAddress.district]: '',
  [EnumAddress.townCode]: '',
  [EnumAddress.address]: '',
});
// #endregion Iaddress
