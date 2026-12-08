import { PaginationProps as BsPaginationProps } from 'react-bootstrap';

export interface PageProps {
  /** 每頁顯示幾筆 */
  pageSize?: number;
  /** 當前頁數 */
  page?: number;
  /** 總筆數 */
  totalCount?: number;
}

export interface CustomPaginationProps extends PageProps {
  rounded?: boolean;
  alignment?: 'left' | 'right' | 'center';
  /** 回傳當前的頁碼(page)、每頁筆數(pageSize)、總筆數(count) */
  onPageChange?: (page: number, pageSize: number, count: number) => void;
}

export interface PaginationProps
  extends BsPaginationProps,
    CustomPaginationProps {
  style?: React.CSSProperties;
  /** 是否顯示頁碼清單 */
  showPageItem?: boolean;
}
