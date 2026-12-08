import { EnumAddress, Iaddress } from './init';

/** Iaddress 地址顯示格式  */
const addressDisplay = (addressObj?: Iaddress) =>
  !addressObj
    ? ''
    : `${addressObj[EnumAddress.city]}-${addressObj[EnumAddress.district]}-${
        addressObj[EnumAddress.address]
      }`;

export default addressDisplay;
