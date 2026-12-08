declare type NumberAttr =
  | number
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | '11'
  | '12';
declare type ColOrder = 'first' | 'last' | NumberAttr;
declare type ColSize = boolean | 'auto' | NumberAttr;
declare type ColSpec =
  | ColSize
  | {
      span?: ColSize;
      offset?: NumberAttr;
      order?: ColOrder;
    };
export interface GridProps {
  container?: boolean;
  row?: boolean;
  col?: boolean;

  children: React.ReactNode;
  /** 元件的class*/
  className?: string;
  /** 元件的style */
  style?: React.CSSProperties;
  /** 極小 斷點範圍 <576px */
  xs?: ColSpec;
  /** 小 斷點範圍 ≥576px	 */
  sm?: ColSpec;
  /** 中 斷點範圍 ≥768px	 */
  md?: ColSpec;
  /** 大 斷點範圍 ≥992px	 */
  lg?: ColSpec;
  /** 特大 斷點範圍 ≥1200px	 */
  xl?: ColSpec;
}
export default GridProps;
