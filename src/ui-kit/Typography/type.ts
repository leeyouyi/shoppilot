import { TypographyEnum, BsClassEnum } from './enum';

export interface TypographyProps {
  onClick?: () => void;
  /** 元件的內容 */
  children: React.ReactNode;

  /** 元件的class*/
  className?: string;

  /** 元件的style */
  style?: React.CSSProperties;

  /** 導入 bootstrap 的Class */
  bsClass?: BsClassEnum[];
  /** 如果為true，該元素不會換行(注意：overflow必須在block/inline-block才會生效)
   * 使用以下CSS
   * white-space: nowrap
   * text-overflow: ellipsis
   * overflow: hidden
   * */
  noWrap?: boolean;

  /**如果為true，加上p元素的Style   */
  paragraph?: boolean;

  /** 設定 text-align */
  align?: 'center' | 'inherit' | 'justify' | 'left' | 'right';

  /** 如果為true，給予底部間距 */
  gutterBottom?: boolean;

  /** 用於根節點的元素，預設為div */
  component?: TypographyEnum;

  /** 元件的CSS display屬性 */
  display?:
    | 'inline'
    | 'block'
    | 'contents'
    | 'flex'
    | 'grid'
    | 'inline-block'
    | 'inline-flex'
    | 'inline-grid'
    | 'inline-table'
    | 'list-item'
    | 'run-in'
    | 'table'
    | 'table-caption'
    | 'table-column-group'
    | 'table-header-group'
    | 'table-footer-group'
    | 'table-row-group'
    | 'table-cell'
    | 'table-column'
    | 'table-row'
    | 'none'
    | 'initial'
    | 'inherit';
}
export default TypographyProps;
