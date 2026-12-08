import { Fragment, useEffect, useState } from "react";
import { Table as BsTable } from "react-bootstrap";
import Checkbox from "ui-kit/Checkbox";
import { classCombine, isUndefined } from "ui-kit/consts";
import Pagination from "components/Pagination";
import { Iobject } from "ui-kit/type";
import ScrollTableDiv from "components/ScrollTableDiv";
import { CustomPaginationProps } from "components/Pagination/type";
import LoadingMask from "components/LoadingMask";
import { IsortObj, ItableColumn, TableProps } from "./type";
import TablePagination from "./components/TablePagination";
import CreateRowTd from "./components/CreateRowTd";
import { PAGE_SIZE_OPTIONS, sortArrayObject } from "./consts";

/**
 * 1. 【column】
 *      一. field = itemNo，可直接於 data 插入項次(index)。
 *      二. selected 開啟(default: true)且資料內需有 [selectedField] 的欄位(default: 'selected')，才有選取 row 的功能。
 * 2. seletected 要寫回資料，必須有 onDataChange 的屬性
 *    ex: onDataChange={handleDataChange}
          const handleDataChange: TableProps<Idetail>['onDataChange'] = (
            rows,
            rowStart,
            rowEnd,
          ) => {
            setDetails((prev) =>
              prev.map((obj, idx) =>
                idx >= rowStart && idx <= rowEnd ? rows[idx - rowStart] : obj,
              ),
            );
          };
 * 3. page, pageSize 可由外部控制, 內部用 useEffect 同步
 * 4. serverRender 模式, 記得傳入 page, pageSize, count, onPageChange 並設定 serverRender={true}
 *
 * @param props TableProps
 * @returns
 */
const Table = <T extends { id: string | number }>(props: TableProps<T>) => {
  const {
    disabledPagination,
    serverRender = false,
    columns,
    data = [],
    // variant,
    theadVariant: thVariant = "",
    // borderStyle,
    // hover = true,
    size = "sm",
    /** 預設第一頁(0) */
    page: pageTemp = 0,
    /** 預設是資料長度 */
    totalCount = data.length,
    pageSizeOptions = [
      ...PAGE_SIZE_OPTIONS,
      totalCount > 1000 ? totalCount : 1000,
    ],
    pageSize: pageSizeTemp = !disabledPagination
      ? pageSizeOptions[0]
      : data.length,
    paginationProps,
    className = "",
    theadClass: thClassName = "",
    thStyle = {},
    tdStyle = {},
    selectedField = "selected",
    editField = "edit",
    itemNoField = "itemNo",
    onPageChange,
    onDataChange,
    renderCell,
    loading: loadingTemp = false,
    ScrollTableDivProps,
    selectedRef,
    ...other
  } = props;

  const [rows, setRows] = useState<T[]>([]);
  const [page, setPage] = useState(pageTemp);
  const [loading, setLoading] = useState(loadingTemp);

  const [sortObj, setSortObj] = useState<IsortObj<T>>({
    targetField: itemNoField as keyof T,
    sortType: null,
  });

  const [pageSize, setPageSize] = useState(pageSizeTemp);
  /** 要顯示的筆數起始； serverRender 永遠是第一頁，所以是0 */
  const rowStart = serverRender ? 0 : page * pageSize;
  /** 要顯示的筆數結束； serverRender 永遠是得到資料的長度 .length */
  const getRowEnd = (): number => {
    const temp = (page + 1) * pageSize - 1;
    if (serverRender) {
      return data.length;
    }
    // 如果計算出來的長度高於資料長度，那就顯示資料長度
    return temp > data.length ? data.length : temp;
  };

  const rowEnd = getRowEnd();

  const dataChangeTrigger = (
    newData: T[],
    updateRows: boolean,
    selectedRowIdx: number,
    isSortChange?: boolean
  ) => {
    if (onDataChange != null && !isSortChange) {
      onDataChange(newData, rowStart, rowEnd, selectedRowIdx);
    } else if (updateRows) {
      // 淺複製，不然只更改排序，記憶體位置還是一樣，畫面不會更新
      setRows([...newData]);
    }
  };

  const handlePageChange: CustomPaginationProps["onPageChange"] = async (
    _page,
    _pageSize,
    _count
  ) => {
    if (onPageChange) {
      setLoading(true);
      await onPageChange(_page, _pageSize, _count);
      setLoading(false);
    }
    // 不管有沒有onchange 都改變頁數
    setPage(_page);
    setPageSize(_pageSize);
  };

  const theadThClick = (_column: ItableColumn, nowTarget: string): void => {
    const newField = _column.field;
    // 如果是selected 離開
    if (newField === selectedField) {
      return;
    }
    // 如果切換目標，為正排序
    if (newField !== nowTarget) {
      setSortObj(() => {
        return {
          sortType: "desc",
          targetField: newField as keyof T,
        };
      });
      return;
    }
    // 如果沒切換目標，且目標尚未選定
    if (sortObj.sortType === null) {
      setSortObj(() => {
        return {
          sortType: "desc",
          targetField: newField as keyof T,
        };
      });
    } else {
      setSortObj((prev) => {
        return {
          sortType: prev.sortType === "desc" ? "asc" : "desc",
          targetField: newField as keyof T,
        };
      });
    }
  };

  useEffect(() => {
    if (data != null) {
      setSortObj((prev) => ({ ...prev, sortType: null }));
      setRows(
        (data || [])
          .filter((_, idx) => idx >= rowStart && idx <= rowEnd)
          .map((obj, idx) => ({
            ...obj,
            // 插入項次(itemNo)
            itemNo: (serverRender ? page * pageSize : 0) + rowStart + idx + 1,
          }))
      );
    }
  }, [data, pageSize, page]);

  // #region page, pageSize 監聽

  /** 外部 page 改變時，同步更新 page */
  useEffect(() => {
    setPage(pageTemp);
  }, [pageTemp]);

  /** 外部 pageSize 改變時，同步更新 pageSize */
  useEffect(() => {
    setPageSize(pageSizeTemp);
  }, [pageSizeTemp]);
  // #endregion

  useEffect(() => {
    if (sortObj.sortType !== null) {
      const newData = sortArrayObject(
        rows,
        sortObj.targetField,
        sortObj.sortType
      );
      dataChangeTrigger(newData, true, -1, true);
    }
  }, [sortObj]);

  return (
    <>
      <ScrollTableDiv {...ScrollTableDivProps}>
        <BsTable
          style={{ minWidth: "max-content" }}
          className={classCombine(className, "tb-multi")}
          variant="striped"
          size={size}
          {...other}
        >
          <thead
            className={
              (thClassName ? `${thClassName} ` : "") +
              (thVariant ? `thead-${thVariant} ` : "")
            }
          >
            <tr>
              {columns
                .filter((v) => {
                  const { show = true } = v;
                  return show;
                })
                .map((column, i) => {
                  const currentRows = rows;
                  const someTrue = currentRows.some(
                    (obj) => (obj as Iobject)[selectedField] === true
                  );
                  const somefalse = currentRows.some(
                    (obj) => (obj as Iobject)[selectedField] === false
                  );
                  const {
                    width,
                    thStyle: thStyleTemp,
                    field,
                    title,
                    textAlign = "center",
                    sort = true,
                  } = column;
                  return (
                    <Fragment key={`${field}-${String(i)}`}>
                      <th
                        style={{
                          textAlign,
                          verticalAlign: "middle",
                          width,
                          cursor: "pointer",
                          ...thStyle,
                          ...thStyleTemp,
                        }}
                        onClick={() => {
                          if (sort) {
                            // 設定排序目標
                            theadThClick(column, String(sortObj.targetField));
                          }
                        }}
                      >
                        {field === selectedField ? (
                          <Checkbox
                            className="checkbox"
                            name={`thCheck${i}`}
                            label={column.title}
                            checked={someTrue && !somefalse}
                            onChange={(e) => {
                              const { checked } = e.target;
                              // 如果是 undefined 畫面不會顯示check
                              const dataValue = (obj: T) =>
                                isUndefined((obj as Iobject)[selectedField])
                                  ? undefined
                                  : checked;

                              const newData = rows.map((obj) => ({
                                ...obj,
                                [selectedField]: dataValue(obj),
                              }));
                              dataChangeTrigger(newData, true, i);
                            }}
                          />
                        ) : (
                          <span style={{ position: "relative" }}>
                            {title}
                            {/* 是排序目標(sort.targetField)才顯示三角形 */}
                            {field === sortObj.targetField && (
                              <span
                                style={{
                                  display:
                                    // 如果是排序目標，但是沒有排序類型，不顯示三角形
                                    sortObj.sortType === null
                                      ? "none"
                                      : "inline-block",
                                  position: "absolute",
                                  right: "-13px",
                                }}
                              >
                                {sortObj.sortType === "desc" ? "▴" : "▾"}
                              </span>
                            )}
                          </span>
                        )}
                      </th>
                    </Fragment>
                  );
                })}
            </tr>
          </thead>
          <tbody>
            {rows.length > 0 ? (
              rows.map((row, rowIndex) => {
                const haveSelected = columns.filter((v) => {
                  const { show = true, field } = v;
                  return show && field === selectedField;
                });
                const selectedVal = !!(row as Iobject).selected;
                const idVal = String((row as Iobject).id);
                const key = `${idVal}`;
                return (
                  <tr
                    key={key}
                    // 有設定 backgroundColor會影響 hover的style
                    style={
                      selectedVal && haveSelected.length > 0
                        ? { backgroundColor: "#fff6eb" }
                        : {}
                    }
                    // #region 整列的資料 欄位選取事件
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        !isUndefined(selectedVal) &&
                        haveSelected.length > 0
                      ) {
                        const newData = rows.map((obj, idx) => {
                          const dataValue = (row as Iobject)[selectedField];
                          return {
                            ...obj,
                            [selectedField]:
                              idx === rowIndex && !isUndefined(dataValue) // 不是undefined的才會勾選
                                ? !dataValue
                                : (obj as Iobject)[selectedField],
                          };
                        });
                        dataChangeTrigger(newData, true, rowIndex);
                      }
                    }}
                    // #endregion
                  >
                    {columns
                      .filter((v) => v.show || isUndefined(v.show))
                      .map((column) => {
                        const {
                          field,
                          tdStyle: colTdStyle,
                          textAlign = "center",
                        } = column;
                        return (
                          <td
                            aria-label="資料欄位"
                            key={`${field}-${row.id}`}
                            style={{
                              alignItems:
                                field === selectedField || field === "itemNo"
                                  ? "center"
                                  : "left",
                              verticalAlign: "middle",
                              textAlign,
                              ...tdStyle,
                              ...colTdStyle,
                            }}
                          >
                            <CreateRowTd
                              selectedRef={selectedRef}
                              renderCell={renderCell}
                              editField={editField}
                              itemNoField={itemNoField}
                              _rows={[rows, setRows]}
                              dataChangeTrigger={dataChangeTrigger}
                              rowStart={rowStart}
                              row={row}
                              column={column}
                              rowIndex={rowIndex}
                              selectedField={selectedField}
                            />
                          </td>
                        );
                      })}
                  </tr>
                );
              })
            ) : (
              // 無資料
              <tr>
                <td colSpan={columns.length} style={{ textAlign: "center" }}>
                  無資料
                </td>
              </tr>
            )}
          </tbody>
        </BsTable>
      </ScrollTableDiv>
      <LoadingMask show={loading} top="50%" />
      {!disabledPagination && (
        <Pagination
          totalCount={totalCount}
          pageSize={pageSize}
          page={page}
          {...paginationProps}
          style={{ ...paginationProps?.style }}
          onPageChange={handlePageChange}
        >
          <TablePagination
            _pageSize={[pageSize, setPageSize]}
            _page={[page, setPage]}
            count={totalCount}
            onPageChange={handlePageChange}
            pageSizeOptions={pageSizeOptions}
          />
        </Pagination>
      )}
    </>
  );
};

export default Table;
