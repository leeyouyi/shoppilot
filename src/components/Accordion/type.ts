import { ReactNode } from 'react';
import { AccordionProps as BsAccordionProps } from 'react-bootstrap';

export interface AccordionProps
  extends Omit<BsAccordionProps, 'activeKey' | 'onChange'> {
  className?: string;
  /** 內容 */
  children: ReactNode;
  /** 標題 */
  title: string;
  /** 左側ICON */
  icon?: ReactNode;
  /** 副標題 */
  subTitle?: string;
  /** 開關時，回傳當前頁面的狀態 */
  onChange?: (activeKey: boolean) => void;
  /** 預設開關 */
  defaultOpen?: boolean;
  /** 目前頁面開關 */
  open?: boolean;
  /** 標題的className */
  titleClassName?: string;
  /** 刪除事件 - !isUndefined 時，會出現 delete Icon */
  onDelete?: () => void;
  /** 會提示圓形警告的數字字元 */
  todoCount?: number;
  /** 如果為true，badge會變成打勾 */
  isDone?: boolean;
}
