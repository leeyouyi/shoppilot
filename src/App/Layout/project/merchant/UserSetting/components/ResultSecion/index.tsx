import { UseFormReturn } from "react-hook-form";
import { TableProps } from "components/Table/type";
import Rim from "components/CfForm/Rim";
import Table from "components/Table";
import EpageType from "enum/EpageType";
import DeleteConfirmIconButton from "components/Dialog/DeleteConfirm/components/DeleteConfirmIconButton";
import useAxios from "axios/useAxios";
import useNotify from "utils/useNotify";
import { MethodEnum } from "axios/type";
import EapiUrl from "axios/EapiUrl";
import EditIconButton from "components/IconButton/components/EditIconButton";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { selectUserInfo } from "features/user/userInfoSlice";
import { resetUserInfo } from "features/common/commonSlice";
import { DetailForm, Edetail, Idetail } from "../../type";
import getColumns from "./consts";
import ConfirmIconButton from "./ConfirmIconButton";
import Erole from "../../../AuthSetting/enum";

export interface ResultSecionProps {
  formReturnDetail: UseFormReturn<DetailForm>;
  handleSearchRow: (toPage: EpageType, row: Idetail) => () => void;
  reloadSearch: () => Promise<boolean>;
}

/** 結果清單 */
const ResultSecion = (props: ResultSecionProps) => {
  const { doAxios } = useAxios();
  const { apiNotify } = useNotify();

  const dispatch = useAppDispatch();

  const { isPowerAdmin } = useAppSelector(selectUserInfo);

  const { formReturnDetail, handleSearchRow, reloadSearch } = props;

  // #region formReturnDetail
  const { watch: watchDetail } = formReturnDetail;
  const detail = watchDetail("detail");
  // #endregion formReturnDetail

  const handleSetUserRole =
    (row: Idetail, roleId: Erole) => async (): Promise<boolean> => {
      const { taxIdNumber, memberId, userId } = row;

      if (!taxIdNumber || !memberId || !userId || !roleId) return false;

      const response = await doAxios<
        {
          taxIdNumber: string;
          memberId: string;
          userId: string;
          roleId: string;
        },
        null
      >(MethodEnum.post, EapiUrl.E33, {
        taxIdNumber,
        memberId,
        userId,
        roleId,
      });

      const { apiSuccess } = apiNotify(response?.data);
      if (apiSuccess) {
        // 重新載入使用者資訊
        dispatch(resetUserInfo());
        reloadSearch();
      }
      return apiSuccess;
    };

  const handleDelete = (row: Idetail) => async (): Promise<boolean> => {
    const { memberId, userId } = row;

    if (!memberId || !userId) return false;

    const response = await doAxios<{ memberId: string; userId: string }, null>(
      MethodEnum.post,
      EapiUrl.E30,
      { memberId, userId }
    );

    const { apiSuccess } = apiNotify(response?.data);
    if (apiSuccess) {
      reloadSearch();
    }
    return apiSuccess;
  };

  const renderCell: TableProps<Idetail>["renderCell"] = (params) => {
    const { field, row } = params;

    switch (field) {
      case "func":
        return (
          <>
            {row[Edetail.menuSettingOn] && (
              <EditIconButton onClick={handleSearchRow(EpageType.編輯, row)} />
            )}
            {row[Edetail.deleteUserOn] && (
              <DeleteConfirmIconButton onSubmit={handleDelete(row)} />
            )}
          </>
        );
      case "func2":
        return (
          <>
            {row[Edetail.setIsPowerAdminOn] && (
              <ConfirmIconButton
                icon={<i className="icon-honor" />}
                title="設定為最高管理員"
                confirmContent={
                  <>
                    請確認將 {row[Edetail.userId]} 設為「最高管理員」？
                    <br />
                    您們將互換「ShopPilot 商家後台」的使用功能權限。
                  </>
                }
                onSubmit={handleSetUserRole(row, Erole.最高管理員)}
              />
            )}
            {row[Edetail.setGeneralUserOn] && (
              <ConfirmIconButton
                icon={<i className="icon-user-circle" />}
                title="設定為使用者"
                confirmContent={`請確認將 ${
                  row[Edetail.userId]
                } 設為「使用者」？`}
                onSubmit={handleSetUserRole(row, Erole.使用者)}
              />
            )}
          </>
        );
      default:
        break;
    }
    return undefined;
  };

  return (
    <>
      {/* <TitleIcon icon={<i className="icon-search-form" />} title="結果清單" /> */}
      <Rim>
        <Table
          size="sm"
          data={detail}
          columns={getColumns(isPowerAdmin)}
          renderCell={renderCell}
        />
      </Rim>
    </>
  );
};

export default ResultSecion;
