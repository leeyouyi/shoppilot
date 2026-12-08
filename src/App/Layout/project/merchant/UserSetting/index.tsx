import { useEffect, useState } from "react";
import TitleIcon from "components/TitleIcon";
import { useForm } from "react-hook-form";
import useAxios from "axios/useAxios";
import { MethodEnum } from "axios/type";
import EapiUrl from "axios/EapiUrl";
import useNotify from "utils/useNotify";
import EpageType from "enum/EpageType";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import BtnGroupFixBottom from "components/BtnGroupFixBottom";
import { NodeModel } from "components/Tree/type";
import { useAppSelector } from "store/hooks";
import { selectUserInfo } from "features/user/userInfoSlice";
import { EuserInfo } from "hooks/merchant/useGetUserInfo";
import { DetailForm, Idetail } from "./type";
import ResultSecion from "./components/ResultSecion";
import { IapiRow, RowForm, useInitRow } from "./components/Edit/type";
import Edit from "./components/Edit";
import { Imenu } from "../AuthSetting/components/Edit/type";

export interface MainState {
  pageType: EpageType;
  showResult: boolean;
  menuTree: NodeModel<Imenu>[];
}

/** 管理設定/人員權限設定 */
const UserSetting = (): JSX.Element => {
  const { doAxios } = useAxios();
  const { apiNotify } = useNotify();

  const userInfo = useAppSelector(selectUserInfo);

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
  const initRow = useInitRow(
    userInfo[EuserInfo.taxIdNumber],
    userInfo[EuserInfo.memberId]
  );
  const formReturnRow = useForm<RowForm>({
    defaultValues: { row: initRow },
  });
  const { setValue: setValueRow } = formReturnRow;
  // #endregion formReturnRow

  const handleSearch =
    (doLoading = true) =>
    async (): Promise<boolean> => {
      if (!userInfo[EuserInfo.taxIdNumber]) return false;

      const response = await doAxios<null, Idetail[]>(
        MethodEnum.get,
        `${EapiUrl.E36}/${userInfo[EuserInfo.taxIdNumber]}`,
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
        const { memberId, userId } = row;

        if (!memberId || !userId) return;
        const response = await doAxios<
          {
            memberId: string;
            userId: string;
          },
          IapiRow
        >(MethodEnum.post, EapiUrl.E32, { memberId, userId });
        const { apiSuccess, data } = apiNotify(response?.data, false);
        if (apiSuccess) {
          const { userParam, userTreeDataMenu } = data;
          setValueRow("row", userParam);
          setMenuTree(userTreeDataMenu);
          setPageType(toPage);
        }
      }
    };

  useEffect(() => {
    reloadSearch();
  }, [userInfo[EuserInfo.taxIdNumber]]);

  return (
    <>
      <div hidden={pageType !== EpageType.首頁}>
        <TitleIcon icon={<i className="icon-people" />} title="人員權限設定">
          {userInfo[EuserInfo.isPowerAdmin] && (
            <BtnGroupFixBottom>
              <Button
                variant={ButtonVariantEnum.warning}
                startIcon={<i className="icon-plus" />}
                onClick={handleSearchRow(EpageType.新增)}
              >
                新增
              </Button>
            </BtnGroupFixBottom>
          )}
        </TitleIcon>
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
          formReturnRow={formReturnRow}
          _menuTree={[menuTree, setMenuTree]}
          reloadSearch={reloadSearch}
        />
      )}
    </>
  );
};

export default UserSetting;
