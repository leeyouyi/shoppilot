import { useState } from "react";
import TitleIcon from "components/TitleIcon";
import { useForm } from "react-hook-form";
import { isUndefined } from "ui-kit/consts";
import { useSystemLoginRecordMutation } from "features/api/settingApi";
import { FIRST_PAGE } from "components/Table/consts";
import { formatDate } from "components/DateTimeRow/consts";
import ButtonArea from "components/ButtonArea";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import {
  EnumMaster,
  nameMaster,
  QueryLoginRecordForm,
  useInitDetail,
  useInitMaster,
} from "./init";
import QuerySection from "./QuerySection";
import ResultSecion from "./ResultSecion";

const QueryLoginRecord = () => {
  const [systemLoginRecord] = useSystemLoginRecordMutation();
  const initMaster = useInitMaster();
  const initDetail = useInitDetail();

  const formReturn = useForm<QueryLoginRecordForm>({
    defaultValues: {
      master: initMaster,
      detail: initDetail,
    },
  });
  const { setValue, handleSubmit } = formReturn;
  const [showResult, setShowResult] = useState(false);

  const handleSearch =
    (page?: number, pageSize?: number) =>
    async (input: QueryLoginRecordForm) => {
      const { master: newMaster } = input;
      const requestPage = {
        page: !isUndefined(page) ? page : newMaster.page,
        pageSize: !isUndefined(pageSize) ? pageSize : newMaster.pageSize,
      };
      // Table 下拉時，更新 pageSize
      setValue(nameMaster(EnumMaster.pageSize), requestPage.pageSize);

      const response = await systemLoginRecord({
        ...newMaster,
        ...requestPage,
        [EnumMaster.startDate]: formatDate(newMaster[EnumMaster.startDate]),
        [EnumMaster.endDate]: formatDate(newMaster[EnumMaster.endDate]),
      }).unwrap();

      const {
        page: newPage = FIRST_PAGE,
        totalCount,
        resultList,
      } = response.data || {};
      const list = resultList.map((item, i) => ({
        ...item,
        id: String(i + 1),
      }));
      setValue("detail", list || []);
      setValue(nameMaster(EnumMaster.page), newPage);
      setValue(nameMaster(EnumMaster.totalCount), totalCount);
      setShowResult(true);
    };

  return (
    <>
      <form onSubmit={handleSubmit(handleSearch(FIRST_PAGE))}>
        <TitleIcon icon={<i className="icon-history" />} title="登入紀錄" />
        <QuerySection formReturn={formReturn} />
        <ButtonArea>
          <Button
            variant={ButtonVariantEnum.default}
            startIcon={<i className="icon-redo" />}
            onClick={() => {
              setValue("master", {
                ...initMaster,
              });
              setValue("detail", []);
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
        <>
          <ResultSecion formReturn={formReturn} handleSearch={handleSearch} />
          <h5 style={{ textAlign: "center", marginTop: "15px" }}>
            提示訊息: 有可疑活動或不明裝置登入時，建議變更密碼以確保帳戶安全性。
          </h5>
        </>
      )}
    </>
  );
};

export default QueryLoginRecord;
