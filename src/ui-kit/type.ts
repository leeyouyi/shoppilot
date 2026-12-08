import { HelperTextProps } from './Form/HelperText';

export type Iobject<T = unknown> = Record<string, T>;

export interface Ioption {
  /** 選項值 / id */
  value: string;
  /** 顯示文字 */
  label: string;
  disabled?: boolean;
}
export interface IcheckOption {
  /** 選項值 / id */
  value: string;
  /** 顯示文字 */
  label: string;
  /** 銀行代碼 */
  bankCode?: string;
  /** 下方說明文字 */
  note?: string;
  checked: boolean;
  disabled?: boolean;
}

export type Itrans<T = string> = Record<string, T>;
export type IopTrs<V extends Ioption = Ioption, T = undefined> = {
  options: V[];
  trans: Itrans;
  transOption: Itrans<V>;
  other?: T;
};
export type IuseOpTrs<T extends Ioption = Ioption> = {
  options: T[];
  trans: Itrans;
  getData?: boolean;
};

// #region formControl
export interface Iverifier<T> {
  func: (value: T) => boolean;
  text: string;
}
export interface VerifyProps<T = unknown> extends HelperTextProps {
  /** 預設是否進行驗證 */
  verifyBeforeChange?: boolean;
  /** 驗證序列 */
  verifiers?: Iverifier<T>[];
  /** 錯誤訊息異動事件 (useEffect) */
  onMsgChange?: ({ name, value }: { name: string; value: string }) => void;
}
// #endregion formControl
