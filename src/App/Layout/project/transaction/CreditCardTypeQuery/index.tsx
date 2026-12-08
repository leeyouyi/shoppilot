import { useState } from "react";
import TitleIcon from "components/TitleIcon";
import { useForm } from "react-hook-form";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import { isUndefined } from "ui-kit/consts";
import ButtonArea from "components/ButtonArea";
import { EnumQueryCreditCardTypeOrders } from "features/api/transactionApi/type";
import { combineDateTime } from "components/DateTimeRow/consts";
import { useQueryCreditCardTypeOrdersMutation } from "features/api/transactionApi";
import { FIRST_PAGE } from "components/Table/consts";
import { nameMaster } from "./consts";
import { DetailForm, MasterForm } from "./type";
import { useInitMaster } from "./init";
import QuerySection from "./components/QuerySection";
import ResultSecion from "./components/ResultSecion";
import useNotify from "utils/useNotify";

/** 訂單查詢 - 首頁 */
const CreditCardTypeQuery = (): JSX.Element => {
  const { showNotify } = useNotify();
  const [showResult, setShowResult] = useState(false);

  // #region formReturn
  const initMaster = useInitMaster();
  const formReturn = useForm<MasterForm>({
    defaultValues: {
      master: initMaster,
      reportShow: false,
    },
  });
  const { setValue, handleSubmit } = formReturn;
  // #endregion formReturn

  // #region formReturnDetail
  const formReturnDetail = useForm<DetailForm>({
    defaultValues: { detail: [] },
  });
  const { setValue: setValueDetail } = formReturnDetail;
  // #region formReturnDetail

  const [QueryCreditCardTypeOrders] = useQueryCreditCardTypeOrdersMutation();

  const handleSearch =
    (doLoading = true, page?: number, pageSize?: number) =>
    async (input: MasterForm) => {
      // setValue("reportShow", false);

      const { master: newMaster } = input;
      const requestPage = {
        page: !isUndefined(page) ? page : newMaster.page,
        pageSize: !isUndefined(pageSize) ? pageSize : newMaster.pageSize,
      };
      // Table 下拉時，更新 pageSize
      setValue(
        nameMaster(EnumQueryCreditCardTypeOrders.pageSize),
        requestPage.pageSize
      );

      const response = await QueryCreditCardTypeOrders({
        ...newMaster,
        ...requestPage,
        [EnumQueryCreditCardTypeOrders.tradingDateStart]: combineDateTime(
          newMaster[EnumQueryCreditCardTypeOrders.tradingDateStart],
          "00",
          "00"
        ),
        [EnumQueryCreditCardTypeOrders.tradingDateEnd]: combineDateTime(
          newMaster[EnumQueryCreditCardTypeOrders.tradingDateEnd],
          "23",
          "59"
        ),
        [EnumQueryCreditCardTypeOrders.tradeHistoryDateStart]: combineDateTime(
          newMaster[EnumQueryCreditCardTypeOrders.tradeHistoryDateStart],
          "00",
          "00"
        ),
        [EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd]: combineDateTime(
          newMaster[EnumQueryCreditCardTypeOrders.tradeHistoryDateEnd],
          "23",
          "59"
        ),
      }).unwrap();
      if (doLoading) {
        // close loading
        // dispatch(closeLoading());
      }

      if (!response.data) {
        setValueDetail("detail", []);
        setShowResult(true);
        showNotify({
          header: "系統訊息",
          title: response.msg,
          type: "failure",
        });
        return;
      }
      const {
        page: newPage = FIRST_PAGE,
        totalCount,
        resultList,
      } = response.data || {};

      const list = resultList.map((item, i) => ({
        ...item,
        id: String(i + 1),
      }));
      setValueDetail("detail", list || []);
      setValue(nameMaster(EnumQueryCreditCardTypeOrders.page), newPage);
      setValue(
        nameMaster(EnumQueryCreditCardTypeOrders.totalCount),
        totalCount
      );
      setShowResult(true);
    };

  return (
    <>
      <form onSubmit={handleSubmit(handleSearch(true, FIRST_PAGE))}>
        <TitleIcon icon={<i className="icon-bill" />} title="訂單查詢" />
        <QuerySection formReturn={formReturn} />
        <ButtonArea>
          <Button
            variant={ButtonVariantEnum.default}
            startIcon={<i className="icon-redo" />}
            onClick={() => {
              setValue("master", {
                ...initMaster,
              });
              setValueDetail("detail", []);
              setShowResult(false);
            }}
          >
            清除
          </Button>
          <Button type="submit" startIcon={<i className="icon-Search" />}>
            開始搜尋
          </Button>
        </ButtonArea>
      </form>
      {showResult && (
        <ResultSecion
          formReturn={formReturn}
          formReturnDetail={formReturnDetail}
          handleSearch={handleSearch}
        />
      )}
    </>
  );
};

export default CreditCardTypeQuery;
