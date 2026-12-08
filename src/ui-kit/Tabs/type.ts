import { CSSProperties } from 'react';
import { NavLinkProps, TabContainerProps, ColProps } from 'react-bootstrap';

export interface ITabData extends NavLinkProps {
  eventKey: string;
  /** Tab顯示名稱 */
  title: string;
  /** 是否顯示該Tab */
  show?: boolean;

  titleStyle?: React.CSSProperties;
  childrenStyle?: React.CSSProperties;
}

export interface TabsProps extends TabContainerProps {
  /**
   * 屬性說明
   * - eventKey: EventKey
   *
   * Tab的ID；onSelect事件會回傳目前所選定的ID
   * - title: React.ReactNode
   *
   * 顯示在tab上的文字
   * - disabled: boolean
   *
   * 是否禁用
   * - tabClassName: string
   *
   * tab的ClassName
   * - children: React.ReactNode
   *
   * tab下方呈現內容
   */
  data: ITabData[];

  /** tab區塊的屬性，有GridSystem可用 */
  tabColProps?: ColProps;
  /** tab區塊的屬性，有GridSystem可用 */
  childrenColProps?: ColProps;
  variant?: 'tabs' | 'pills' | 'bordered';
  /** 頁籤區塊的style */
  tabStyle?: CSSProperties;
  /** 頁籤最上層區塊的style */
  tabGroupStyle?: CSSProperties;
  /** 內容區塊的style */
  childrenStyle?: CSSProperties;
  tabPosition?: 'top' | 'left' | 'right';
  /** 內容最上層的style */
  childrenGroupStyle?: CSSProperties;
  /** tab寬度是否滿版 */
  tabFullWidth?: boolean;
}
