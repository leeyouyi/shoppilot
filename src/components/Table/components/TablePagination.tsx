import { useEffect, useState } from "react";
import ReactSelect from "ui-kit/ReactSelect";
import { FIRST_PAGE } from "../consts";

export interface TablePaginationProps {
  pageSizeOptions: number[];
  _page: [number, React.Dispatch<React.SetStateAction<number>>];
  _pageSize: [number, React.Dispatch<React.SetStateAction<number>>];
  count: number;

  onPageChange?: (page: number, pageSize: number, count: number) => void;
}
/** 回傳資料範圍字串 */
const TablePagination = (props: TablePaginationProps): JSX.Element => {
  const {
    _pageSize: [pageSize, setPageSize],
    count,
    onPageChange,
    _page: [page, setPage],
    pageSizeOptions,
  } = props;

  const [maxPage, setMaxPage] = useState(0);

  useEffect(() => {
    // 如果pageSize大於總筆數，即為 1 頁
    setMaxPage(pageSize > count ? 1 : Math.ceil(count / pageSize) || 0);
  }, [pageSize, count]);

  useEffect(() => {
    // 重新計算最大頁數  取得最小整數(總筆數 / 每頁筆數)
    setMaxPage(Math.ceil(count / pageSize));
  }, [count]);

  useEffect(() => {
    // 如果page超過/等於(因為page是從0開始)，更新最大頁碼(maxPage)
    if (page >= maxPage) {
      // 如果小於firstPage那就回傳firstPage，不然會回傳-1
      const val = maxPage - 1;
      setPage(val > FIRST_PAGE ? val : FIRST_PAGE);
    }
  }, [maxPage]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <span>第</span>
      <span>
        <ReactSelect
          isDisabled={maxPage <= 0}
          value={String(page)}
          key={String(Math.random())}
          options={new Array(maxPage).fill("").map((_, i) => ({
            label: String(i + 1),
            value: String(i),
          }))}
          onChange={(newValue: any) => {
            if (onPageChange) {
              onPageChange(Number(newValue), pageSize, count);
            } else {
              setPage(Number(newValue));
            }
          }}
        />
      </span>
      <span>/ {maxPage} 頁，每頁</span>
      <ReactSelect
        isSearchable={false}
        isDisabled={maxPage <= 0}
        value={String(pageSize)}
        key={String(Math.random())}
        options={pageSizeOptions.map((v) => ({
          label: String(v),
          value: String(v),
        }))}
        onChange={(newValue: any) => {
          // 選擇的新每頁筆數
          const newPageSize = Number(newValue);
          // 計算新筆數的最大頁碼
          const newMaxPage =
            (newPageSize > count ? 1 : Math.ceil(count / newPageSize)) - 1;

          const getPage = (): number => {
            // 如果新頁碼大於現在的頁數(超過)則沿用之前的頁碼
            if (newMaxPage >= page) {
              return page;
            }
            return newMaxPage;
          };

          if (onPageChange) {
            onPageChange(getPage(), newPageSize, count);
          } else {
            setPage(getPage());
          }
          setPageSize(newPageSize);
        }}
      />
      <span> 筆 ，共{count}筆</span>
    </div>
  );
};
export default TablePagination;
