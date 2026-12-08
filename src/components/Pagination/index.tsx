import { FIRST_PAGE, PAGE_SIZE } from "components/Table/consts";

import { Pagination as BsPagination } from "react-bootstrap";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import { PaginationProps } from "./type";

/** 分頁 */
const Pagination = (props: PaginationProps): JSX.Element => {
  const {
    pageSize = PAGE_SIZE,
    // page從0開始
    page = FIRST_PAGE,
    totalCount = 0,
    onPageChange,
    // alignment = 'left',
    // rounded = false,
    showPageItem = false,
    // showFirstBtn = false,
    // showLastBtn = false,
    children,
    ...other
  } = props;

  /** 總頁數 */
  const totalPage =
    // 有餘數，就多加一頁(23筆→3頁 20筆→2頁)
    totalCount % pageSize > 0
      ? parseInt(String(totalCount / pageSize), 10) + 1
      : parseInt(String(totalCount / pageSize), 10);

  /** 下一頁 click */
  const handleNextPage = () => {
    // 下一頁(+1)
    const newPage = page + 1;
    if (onPageChange)
      onPageChange(
        newPage + 1 > totalPage ? totalPage - 1 : newPage,
        pageSize,
        totalCount
      );
  };
  /** 上一頁 click */
  const handlePrevPage = () => {
    const newPage = page - 1;

    if (onPageChange) {
      onPageChange(
        newPage >= FIRST_PAGE ? newPage : FIRST_PAGE,
        pageSize,
        totalCount
      );
    }
  };
  /** 頁數click */
  const handleItemClick = (index: number) => {
    if (onPageChange) onPageChange(index, pageSize, totalCount);
  };
  /** 第一頁 click */
  const handleFirstPage = () => {
    if (onPageChange) onPageChange(FIRST_PAGE, pageSize, totalCount);
  };
  /** 最後一頁 click */
  const handleLastPage = () => {
    if (onPageChange) onPageChange(totalPage - 1, pageSize, totalCount);
  };

  return (
    <BsPagination as="div" className="paginator div-tb" {...other}>
      <div className="td wid_80px">
        <div className="btn-group">
          <Button
            disabled={totalCount === 0}
            variant={ButtonVariantEnum.none}
            size="sm"
            startIcon={<i className="icon-first-page" />}
            onClick={handleFirstPage}
          />
          <Button
            disabled={totalCount === 0}
            variant={ButtonVariantEnum.none}
            size="sm"
            startIcon={<i className=" icon-chevron-left" />}
            onClick={handlePrevPage}
          />
        </div>
      </div>

      {showPageItem &&
        new Array(totalPage).fill("").map((v, i) => {
          return (
            <BsPagination.Item
              key={v + String(i + 1)}
              onClick={() => {
                handleItemClick(i);
              }}
              active={i === page}
            >
              {i + 1}
            </BsPagination.Item>
          );
        })}

      <div className="td ct">{children}</div>
      <div className="td rt wid_80px">
        <div className="btn-group">
          <Button
            disabled={totalCount === 0}
            variant={ButtonVariantEnum.none}
            size="sm"
            startIcon={<i className="icon-chevron-right" />}
            onClick={handleNextPage}
          />
          <Button
            disabled={totalCount === 0}
            variant={ButtonVariantEnum.none}
            size="sm"
            startIcon={<i className="icon-last-page" />}
            onClick={handleLastPage}
          />
        </div>
      </div>
    </BsPagination>
  );
};

export default Pagination;
