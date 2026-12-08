import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import EpageType, { pageIconClass, pageTitle } from "enum/EpageType";
import TitleIcon from "components/TitleIcon";
import BtnGroupFixBottom from "components/BtnGroupFixBottom";
import ButtonVariantEnum from "ui-kit/Button/enum";
import Button from "ui-kit/Button";
import Rim from "components/CfForm/Rim";
import { FieldPath, UseFormReturn } from "react-hook-form";
import { getErrorHelperText } from "consts";
import useNotify from "utils/useNotify";
import CfForm from "components/CfForm";
import Input from "components/Input";
import {
  FormPatternVerify,
  FormPatternVerifyEnum,
  FormVerifyFunc,
  FormVerifyEnum,
} from "enum/FormVerifyEnum";
import { MethodEnum } from "axios/type";
import EapiUrl from "axios/EapiUrl";
import useAxios from "axios/useAxios";
import Accordion from "components/Accordion";
import { TreeMethods } from "@minoru/react-dnd-treeview";
import MenuSelectTree from "components/MenuSelectTree";
import { NodeModel } from "components/Tree/type";
import { debounce } from "components/Table/consts";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { resetUserInfo } from "features/common/commonSlice";
import useAllMemberIds from "hooks/merchant/useAllMemberIds";
import { selectUserInfo } from "features/user/userInfoSlice";
import ReactSelect from "components/ReactSelect";
import { Imenu } from "../../../AuthSetting/components/Edit/type";
import CheckingStatusIcon, {
  CheckingStatusIconProps,
} from "./CheckingStatusIcon";
import { Erow, IapiRow, nameRow, RowForm } from "./type";
import VerifyDialog from "../VerifyDialog";

interface EditProps {
  _pageType: [EpageType, Dispatch<SetStateAction<EpageType>>];
  formReturnRow: UseFormReturn<RowForm>;
  _menuTree: [NodeModel<Imenu>[], Dispatch<SetStateAction<NodeModel<Imenu>[]>>];
  reloadSearch: () => void;
}

/** 基本資料 - 編輯 */
const Edit = (props: EditProps) => {
  const { doAxios } = useAxios();
  const { apiNotify } = useNotify();

  const { taxIdNumber } = useAppSelector(selectUserInfo);
  const dispatch = useAppDispatch();

  const {
    _pageType: [pageType, setPageType],
    formReturnRow,
    _menuTree: [menuTree, setMenuTree],
    reloadSearch,
  } = props;

  // #region pageType
  const isPageEdit = pageType === EpageType.編輯;
  const isPageAdd = pageType === EpageType.新增;
  const isEdit = isPageEdit || isPageAdd;
  // #endregion pageType

  /** 基本資料折疊 */
  const [openAccordion, setOpenAccordion] = useState(true);
  /** 使用者代號 check loading */
  const [isLoading, setIsLoading] = useState(false);
  /** 使用者代號 check status */
  const [status, setStatus] = useState<CheckingStatusIconProps["status"]>("");
  const treeRef = useRef<TreeMethods>(null);

  const [showVerifyDialog, setShowVerifyDialog] = useState(false);
  const [email, setEmail] = useState("");

  const handleShowVerifyDialog = (show: boolean) => {
    setShowVerifyDialog(show);
  };
  // #region OpTrs
  const menuByRoleIdOpTrs = useAllMemberIds(taxIdNumber);

  // #region formReturnRow
  const {
    register,
    control,
    watch,
    // setValue: setValueRow,
    handleSubmit,
    trigger,
    clearErrors,
    formState: { errors, submitCount },
  } = formReturnRow;
  const { row } = watch();
  const errorsRoot = errors.row;
  // #endregion formReturnRow

  // #region trigger
  const [doTrigger, setDoTrigger] = useState<Array<FieldPath<RowForm>>>([]);
  useEffect(() => {
    if (doTrigger.length > 0) {
      setTimeout(() => {
        trigger(doTrigger);
        setDoTrigger([]);
      }, 166);
    }
  }, [doTrigger]);

  const handleCancel = () => {
    reloadSearch();
    dispatch(resetUserInfo());
    setPageType(EpageType.首頁);
  };

  // const reloadSearchRow = async () => {
  //   const { memberId, userId } = row;

  //   if (!memberId || !userId) return;
  //   const response = await doAxios<
  //     { memberId: string; userId: string },
  //     IapiRow
  //   >(MethodEnum.post, EapiUrl.E32, { memberId, userId: userId.trim() });

  //   const { apiSuccess, data } = apiNotify(response?.data, false, {
  //     delay: 5000,
  //   });
  //   if (apiSuccess) {
  //     const { userParam, userTreeDataMenu } = data;
  //     setValueRow("row", userParam);
  //     setMenuTree(userTreeDataMenu);
  //   }
  // };

  /** 檢查使用者代號是否存在 */
  const checkUserId = debounce(async (userId: string) => {
    if (!userId) {
      setIsLoading(false);
      setStatus("");
      setDoTrigger([nameRow(Erow.userId)]);
      return;
    }

    const response = await doAxios<
      {
        taxIdNumber: string;
        memberId: string;
        userId: string;
      },
      { exists: boolean }
    >(
      MethodEnum.post,
      EapiUrl.E35,
      {
        taxIdNumber: row[Erow.taxIdNumber],
        memberId: row[Erow.memberId],
        userId,
      },
      false
    );
    const { apiSuccess, data } = apiNotify(response?.data, false);
    if (apiSuccess) {
      setIsLoading(false);
      setStatus(data.exists ? "error" : "success");
      setDoTrigger([nameRow(Erow.userId)]);
    }
  });

  /** 儲存 */
  const handleSave = async (input: RowForm) => {
    const { row: newRow } = input;
    const response = await doAxios<IapiRow, null>(
      MethodEnum.post,
      EapiUrl.E41,
      { userParam: newRow, userTreeDataMenu: menuTree }
    );

    const { apiSuccess } = apiNotify(response?.data);
    if (apiSuccess) {
      handleCancel();
    }
  };

  /** 新增 */
  const handleAdd = async (input: RowForm) => {
    setShowVerifyDialog(true);
    const { row: newRow } = input;
    setEmail(newRow.email || "");
  };

  const handleAddSuccess = () => {
    setShowVerifyDialog(false);
  };

  useEffect(() => {
    // 如果submit後表單有錯誤，切換到使用者資料
    if (errorsRoot) {
      setOpenAccordion(true);
    }
  }, [submitCount]);

  useEffect(() => {
    clearErrors();
  }, [pageType]);

  return (
    <>
      <VerifyDialog
        show={showVerifyDialog}
        onShow={handleShowVerifyDialog}
        formReturnRow={formReturnRow}
        email={email}
        onSuccess={handleAddSuccess}
      />

      <form onSubmit={handleSubmit(isPageAdd ? handleAdd : handleSave)}>
        <TitleIcon
          icon={<i className={pageIconClass(pageType)} />}
          title={pageTitle(pageType, "人員權限設定")}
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
          <Accordion
            open={openAccordion}
            onChange={(e) => {
              setOpenAccordion(e);
            }}
            title="基本資料"
            icon={<i className="icon-profile" />}
            titleClassName="mt10"
          >
            <CfForm
              rows={[
                {
                  fields: [
                    {
                      required: isPageAdd,
                      title: "商店代號",
                      child: !isPageAdd ? (
                        row[Erow.memberId]
                      ) : (
                        <ReactSelect
                          {...getErrorHelperText(errorsRoot?.[Erow.memberId])}
                          control={control}
                          name={nameRow(Erow.memberId)}
                          rules={FormVerifyFunc[FormVerifyEnum.必填]()}
                          value={row[Erow.memberId]}
                          watchValue={() => {
                            watch(nameRow(Erow.memberId));
                          }}
                          options={menuByRoleIdOpTrs.options}
                        />
                      ),
                    },
                    {
                      required: isPageAdd,
                      title: "使用者代號",
                      child: !isPageAdd ? (
                        row[Erow.userId]
                      ) : (
                        <Input
                          {...getErrorHelperText(errorsRoot?.[Erow.userId])}
                          maxLength={15}
                          {...register(nameRow(Erow.userId), {
                            ...FormVerifyFunc[FormVerifyEnum.必填](isPageAdd),

                            validate: () =>
                              status === "error" ? "此帳號已存在。" : undefined,
                            onChange: (e) => {
                              setIsLoading(true);
                              checkUserId(e.target.value);
                            },
                          })}
                          endAdornment={
                            <CheckingStatusIcon
                              isLoading={isLoading}
                              status={status}
                            />
                          }
                        />
                      ),
                    },
                  ],
                },
                {
                  fields: [
                    {
                      required: isEdit,
                      title: "電子郵件",
                      child: !isEdit ? (
                        row[Erow.email]
                      ) : (
                        <Input
                          {...getErrorHelperText(errorsRoot?.[Erow.email])}
                          {...register(nameRow(Erow.email), {
                            ...FormVerifyFunc[FormVerifyEnum.必填](isEdit),
                            pattern:
                              FormPatternVerify[FormPatternVerifyEnum.EMAIL],
                          })}
                        />
                      ),
                    },
                    {
                      required: isEdit,
                      title: "手機號碼",
                      child: !isEdit ? (
                        row[Erow.mobilePhoneNo]
                      ) : (
                        <Input
                          maxLength={10}
                          {...getErrorHelperText(
                            errorsRoot?.[Erow.mobilePhoneNo]
                          )}
                          {...register(nameRow(Erow.mobilePhoneNo), {
                            ...FormVerifyFunc[FormVerifyEnum.必填](isEdit),
                            pattern:
                              FormPatternVerify[FormPatternVerifyEnum.手機],
                          })}
                        />
                      ),
                    },
                  ],
                },
              ]}
            />
          </Accordion>
          {!isPageAdd && (
            <Accordion
              title="功能選單設定"
              icon={<i className="icon-menu" />}
              titleClassName="mt10"
            >
              <Rim>
                {menuTree && menuTree.length > 0 ? (
                  <div style={{ overflow: "auto", height: "40vh" }}>
                    <MenuSelectTree
                      isDisabled={!isEdit}
                      treeRef={treeRef}
                      _treeData={[menuTree, setMenuTree]}
                    />
                  </div>
                ) : (
                  <div style={{ textAlign: "center" }}>
                    <b>無資料</b>
                  </div>
                )}
              </Rim>
            </Accordion>
          )}
        </Rim>
      </form>
    </>
  );
};

export default Edit;
