import { CSSProperties, ReactNode } from 'react';
import { IconsEnum } from 'ui-kit/Icon/svg';
import { AccordionProps as BsAccordionProps } from 'react-bootstrap';

export interface AccordionProps extends BsAccordionProps {
  /**
   * - show - 是否顯示該筆資料
   *
   * - eventKey - Accordion的key值
   *
   * - content - 內容
   *
   * - title - 標題
   *
   * - style - 樣式
   *
   * - onClick - content的onClick事件
   *
   */
  data: IAccordionData[];
  style?: CSSProperties;
  /** 預設打開的Accordion */
  defaultOpenByEventKey?: string;
  /** 左側Icon設定 */
  startIcon?: IconsEnum;
  /** 右側Icon設定 */
  endIcon?: IconsEnum;
  /** 關閉右側ICON旋轉動畫 */
  closeEndIconAnimation?: boolean;
  /** 關閉左側ICON旋轉動畫 */
  closeStartIconAnimation?: boolean;
  /** 左側內容，如有設定 */
  startContent?: ReactNode;
  /** 右側內容，如有設定 */

  endContent?: ReactNode;
}
export interface IAccordionData {
  /** 是否顯示 */
  show?: boolean;
  /** Accordion的key值 */
  eventKey: string;
  /** 內容 */
  content: ReactNode;
  /** 標題 */
  title: ReactNode;
  /** 樣式 */
  style?: CSSProperties;
  /** 內容的onClick事件 */
  onClick?: () => void;
}
