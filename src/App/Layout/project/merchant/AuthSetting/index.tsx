import { useEffect, useState } from "react";
import TitleIcon from "components/TitleIcon";
import { useForm } from "react-hook-form";
import useAxios from "axios/useAxios";
import { MethodEnum } from "axios/type";
import EapiUrl from "axios/EapiUrl";
import useNotify from "utils/useNotify";
import EpageType from "enum/EpageType";
import { NodeModel } from "components/Tree/type";
import { selectUserInfo } from "features/user/userInfoSlice";
import { useAppSelector } from "store/hooks";
import menuTreeTitle from "components/MenuSelectTree/consts";
import { DetailForm, Idetail } from "./type";
import ResultSecion from "./components/ResultSecion";
import { IapiRow, Imenu, RowForm, useInitRow } from "./components/Edit/type";
import Edit from "./components/Edit";

export interface MainState {
  pageType: EpageType;
  showResult: boolean;
  menuTree: NodeModel<Imenu>[];
}

/** 管理設定/預設權限選單 */
const AuthSetting = (): JSX.Element => {
  const { doAxios } = useAxios();
  const { apiNotify } = useNotify();

  const { taxIdNumber } = useAppSelector(selectUserInfo);

  // #region state
  const initState: MainState = {
    pageType: EpageType.首頁,
    showResult: false,
    menuTree: [],
  };
  const [pageType, setPageType] = useState(initState.pageType);
  const [_, setShowResult] = useState(initState.showResult);
  const [menuTree, setMenuTree] = useState(initState.menuTree);
  // #endregion state

  // #region formReturnDetail
  const formReturnDetail = useForm<DetailForm>({
    defaultValues: { detail: [] },
  });
  const { setValue: setValueDetail } = formReturnDetail;
  // #region formReturnDetail

  // #region formReturnRow
  const initRow = useInitRow();
  const formReturnRow = useForm<RowForm>({
    defaultValues: { row: initRow },
  });
  const { setValue: setValueRow } = formReturnRow;

  // #endregion formReturnRow

  const handleSearch =
    (doLoading = true) =>
    async (): Promise<boolean> => {
      if (!taxIdNumber) return false;

      const response = await doAxios<null, Idetail[]>(
        MethodEnum.get,
        `${EapiUrl.E37}/${taxIdNumber}`,
        null,
        doLoading
      );

      const { apiSuccess, data } = apiNotify(response?.data, false);
      if (apiSuccess) {
        setValueDetail("detail", data || []);
      }
      setShowResult(true);
      return apiSuccess;
    };

  const reloadSearch = async (doLoading = true): Promise<boolean> =>
    handleSearch(doLoading)();

  /** 編輯按鈕click */
  const handleSearchRow =
    (toPage: EpageType, row?: Idetail) => async (): Promise<void> => {
      if (toPage === EpageType.新增) {
        setPageType(EpageType.新增);
        setValueRow("row", initRow);
      } else if (row != null) {
        const { roleId } = row;

        if (!roleId) return;
        const response = await doAxios<null, IapiRow>(
          MethodEnum.get,
          `${EapiUrl.E39}/${roleId}`
        );

        const { apiSuccess, data } = apiNotify(response?.data, false);
        if (apiSuccess) {
          const { menuData, ...other } = data;
          setValueRow("row", {
            ...other,
          });
          setMenuTree(menuTreeTitle(menuData));
          setPageType(toPage);
        }
      }
    };

  useEffect(() => {
    reloadSearch();
  }, []);

  return (
    <>
      <div hidden={pageType !== EpageType.首頁}>
        <TitleIcon
          icon={<i className="icon-authority-line" />}
          title="預設權限選單"
        />
        <ResultSecion
          formReturnDetail={formReturnDetail}
          handleSearchRow={handleSearchRow}
          reloadSearch={reloadSearch}
        />
      </div>
      {[EpageType.編輯, EpageType.查看, EpageType.新增].some(
        (item) => item === pageType
      ) && (
        <Edit
          _pageType={[pageType, setPageType]}
          _menuData={[menuTree, setMenuTree]}
          formReturnRow={formReturnRow}
          reloadSearch={reloadSearch}
        />
      )}
    </>
  );
};

export default AuthSetting;
