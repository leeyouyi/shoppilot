import { Dispatch, SetStateAction } from "react";
import EpageType, { pageIconClass, pageTitle } from "enum/EpageType";
import TitleIcon from "components/TitleIcon";
import BtnGroupFixBottom from "components/BtnGroupFixBottom";
import ButtonVariantEnum from "ui-kit/Button/enum";
import Button from "ui-kit/Button";
import Rim from "components/CfForm/Rim";
import { UseFormReturn } from "react-hook-form";
import useNotify from "utils/useNotify";
import { MethodEnum } from "axios/type";
import EapiUrl from "axios/EapiUrl";
import useAxios from "axios/useAxios";
import MenuSelectTree from "components/MenuSelectTree";
import { NodeModel } from "components/Tree/type";
import { useAppDispatch } from "store/hooks";
import { resetUserInfo } from "features/common/commonSlice";
import { Erow, IapiRow, Imenu, RowForm } from "./type";

interface EditProps {
  _pageType: [EpageType, Dispatch<SetStateAction<EpageType>>];
  formReturnRow: UseFormReturn<RowForm>;
  _menuData: [NodeModel<Imenu>[], Dispatch<SetStateAction<NodeModel<Imenu>[]>>];
  reloadSearch: () => void;
}

/** 基本資料 - 編輯 */
const Edit = (props: EditProps) => {
  const { doAxios } = useAxios();
  const { apiNotify } = useNotify();

  const dispatch = useAppDispatch();

  const {
    _pageType: [pageType, setPageType],
    formReturnRow,
    _menuData: [menuData, setMenuData],
    reloadSearch,
  } = props;

  // #region pageType
  const isPageEdit = pageType === EpageType.編輯;
  const isPageAdd = pageType === EpageType.新增;
  const isEdit = isPageEdit || isPageAdd;
  // #endregion pageType

  // #region formReturnRow
  const { watch, handleSubmit } = formReturnRow;
  const row = watch("row");
  // #endregion formReturnRow

  const handleCancel = () => {
    reloadSearch();
    // 重新載入使用者資訊
    dispatch(resetUserInfo());
    setPageType(EpageType.首頁);
  };

  const handleSave = async (input: RowForm) => {
    const { row: newRow } = input;

    const response = await doAxios<IapiRow, null>(
      MethodEnum.post,
      EapiUrl.E40,
      { ...newRow, menuData }
    );

    const { apiSuccess } = apiNotify(response?.data);
    if (apiSuccess) {
      handleCancel();
    }
  };

  return (
    <form onSubmit={handleSubmit(handleSave)}>
      <TitleIcon
        icon={<i className={pageIconClass(pageType)} />}
        title={pageTitle(pageType, `${row[Erow.role] ?? ""}預設權限選單`)}
      >
        <BtnGroupFixBottom>
          {isEdit && (
            <Button
              type="submit"
              variant={ButtonVariantEnum.warning}
              startIcon={<i className="icon-check" />}
            >
              儲存提交
            </Button>
          )}
          <Button
            variant={ButtonVariantEnum.default}
            startIcon={<i className="icon-arrow-left" />}
            onClick={handleCancel}
          >
            返回
          </Button>
        </BtnGroupFixBottom>
      </TitleIcon>
      <Rim>
        <MenuSelectTree
          isDisabled={!isEdit}
          _treeData={[menuData, setMenuData]}
          toolbarRootProps={{ hidden: true }}
        />
      </Rim>
    </form>
  );
};

export default Edit;
