import { CSSProperties, MutableRefObject, ReactNode } from 'react';
import { DivSXProps } from 'ui-kit/@emotion/DivSX';
import { PageProps, PaginationProps } from '../Pagination/type';
import { Ioption } from '../../ui-kit/type';

export interface RenderCellParam<T> {
  field: string;
  value: string;
  column: ItableColumn;
  row: T;
  rows: T[];
  rowIndex: number;
  /** 更新 Table copyData 裡的資料 */
  onChange: ({ field, value }: { field: string; value: unknown }) => void;
}

export interface ItableColumn {
  /** 是否開啟排序功能 */
  sort?: boolean;
  /** width */
  width?: number;
  /** 對應data的欄位名稱 */
  field: string;
  /** 要呈現的內容 */
  title?: ReactNode;
  /** 是否顯示該筆資料 */
  show?: boolean;
  /** 編輯功能的Input Type */
  editor?: 'text' | 'number' | 'select';
  /** 當 editor = 'select'時，option選項的內容 */
  editorOption?: Ioption[];
  /** 標題的style */
  thStyle?: CSSProperties;
  /** 該欄的style */
  tdStyle?: CSSProperties;
  textAlign?:
    | 'center'
    | 'end'
    | 'justify'
    | 'left'
    | 'match-parent'
    | 'right'
    | 'start';
}

export interface TableProps<T> extends PageProps {
  /** 服務端渲染(Server-Side-Rendering)：由服務端(API)進行分頁控制時
   *
   * 傳入 頁碼(page)、每頁顯示筆數(pageSize)、總筆數(count)
   *
   * 並透過 onPageChange事件回傳新的頁碼、每頁顯示筆數、總筆數來取得新資料。
   *
   * 範例請參考 [ServerRender 頁面](/?path=/docs/元件-table--a-13-server-render) */
  serverRender?: boolean;
  /** 當需要客製化欄位內容時，可使用此屬性。參考範例： [ServerRender 頁面](/?path=/docs/元件-table--a-13-server-render) */
  renderCell?: (params: RenderCellParam<T>) => ReactNode;
  /** 會回傳當前的頁碼(page)、每頁顯示筆數(pageSize)、總筆數(count)。 */
  onPageChange?: (
    page: number,
    pageSize: number,
    count: number,
  ) => Promise<void>;
  onDataChange?: (
    rows: T[],
    rowStart: number,
    rowEnd: number,
    selectedRowIdx: number,
  ) => void /** 表頭資料，可設定表格要顯示的欄位與樣式 */;
  columns: ItableColumn[];
  /** 表格TableProps資料，由columns的field欄位決定要顯示的資料 */

  data: T[];
  /** 表格主題 */
  // variant?:
  //   | 'danger'
  //   | 'dark'
  //   | 'info'
  //   | 'light'
  //   | 'pink'
  //   | 'primary'
  //   | 'purple'
  //   | 'secondary'
  //   | 'striped';
  /** 標題列的樣式 */
  theadVariant?: 'light' | 'dark';
  /** 表格的Class */
  className?: string;
  /** 標題列的 Class */
  theadClass?: string;
  /** 格線樣式 */
  // borderStyle?: 'bordered' | 'borderless';
  /** hover效果 */
  // hover?: boolean;
  /** 表格尺寸 */
  size?: 'sm';
  /** 「每頁筆數」下拉選單內容' */
  pageSizeOptions?: number[];
  /** 頁碼選擇器；可使用pagination元件的屬性，屬性請參閱[pagination元件](/?path=/docs/%E5%85%83%E4%BB%B6-pagination--a-patination) */
  paginationProps?: PaginationProps;
  /** Table 表頭(thead)的style */
  thStyle?: React.CSSProperties;
  /** Table 內容(tbody)的style */
  tdStyle?: React.CSSProperties;
  /** 當 columns 屬性的 field 值為 selectedField 設定的值時(預設為 "selected")，該欄位會顯示「欄位選擇」功能 */
  selectedField?: string;
  /** 當 columns 屬性的 field 值為 editField 設定的值(預設為 "edit")且data屬性的資料裡有edit並且為true的時候，該欄位會顯示欄位「編輯」功能 */
  editField?: string;
  /** 當 columns 屬性的 field 值為 itemNoField 設定的值時(預設為 "itemNo")，該欄位會顯示「項次 (Index)」 */
  itemNoField?: string;

  /** 是否打開selected選擇後的背景顏色改變功能 */
  selectedStyle?: boolean;
  /** 是否關閉頁面選擇器 */
  disabledPagination?: boolean;
  loading?: boolean;
  ScrollTableDivProps?: DivSXProps;
  selectedRef?: MutableRefObject<(HTMLInputElement | null)[]>;
}

export interface IsortObj<T> {
  targetField: keyof T;
  sortType: 'asc' | 'desc' | null;
}
