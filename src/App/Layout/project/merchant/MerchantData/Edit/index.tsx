import { Dispatch, SetStateAction, useEffect, useState } from "react";
import PageTypeEnum from "enum/EpageType";
import TitleIcon from "components/TitleIcon";
import BtnGroupFixBottom from "components/BtnGroupFixBottom";
import ButtonVariantEnum from "ui-kit/Button/enum";
import Button from "ui-kit/Button";
import Rim from "components/CfForm/Rim";
import { useForm } from "react-hook-form";
import Tabs, { TabsProps } from "components/Tabs";
import todoOrDown from "components/Tabs/consts";
import { TabContainer, TabContent, TabPane } from "react-bootstrap";
import {
  EnumBankingInfo,
  EnumCompanyInfoResult,
  EnumCompanyOwnerInfoResult,
  IbankingInfo,
  IcompanyInfoResult,
  IcompanyOwnerInfoResult,
  IresquestMerchantData,
} from "features/api/merchantApi/type";
import { dateStrParse, formatDate } from "ui-kit/DatePicker/consts";
import { useUpdateMerchantDataMutation } from "features/api/merchantApi";
import { fieldErrorCount } from "consts";
import { objToFormData } from "axios/consts";
import useNotify from "utils/useNotify";
import BankingInfoSection from "./component/BankingInfoSection";
import CompanyInfoSection from "./component/CompanyInfoSection";
import CompanyOwnerInfoSection from "./component/CompanyOwnerInfoSection";
import { MerchantForm } from "../type";
import filesToSerialObj from "../consts";
import EnumTab from "./component/enum";

interface EditProps {
  _pageType: [PageTypeEnum, Dispatch<SetStateAction<PageTypeEnum>>];
  companyInfoResult: IcompanyInfoResult;
  companyOwnerInfoResult: IcompanyOwnerInfoResult;
  bankingInfo: IbankingInfo;
  /** 取得詳細資料 */
  getMerchantData: (params: IresquestMerchantData) => void;
}

/** 基本資料 - 編輯 */
const Edit = (props: EditProps) => {
  const { showNotify } = useNotify();
  const {
    _pageType: [, setPageType],
    companyInfoResult,
    companyOwnerInfoResult,
    bankingInfo,
  } = props;

  const [activeKey, setActiveKey] = useState(EnumTab.companyInfoResult);

  // #region hook-form
  const formReturn = useForm<MerchantForm>({
    defaultValues: {
      companyInfoResult,
      companyOwnerInfoResult: {
        ...companyOwnerInfoResult,
        [EnumCompanyOwnerInfoResult.dateOfBirth]: dateStrParse()(
          companyOwnerInfoResult.dateOfBirth
        ),
      },
      bankingInfo,
    },
  });
  const { handleSubmit, formState } = formReturn;
  const { errors, submitCount, isSubmitted } = formState;
  // #endregion hook-form

  const [updateMerchantData] = useUpdateMerchantDataMutation();
  const handleSave = async (input: MerchantForm) => {
    const {
      companyInfoResult: newCompanyInfoResult,
      companyOwnerInfoResult: newCompanyOwnerInfoResult,
      bankingInfo: newBankingInfo,
    } = input;

    const request = {
      companyInfoResult: newCompanyInfoResult,
      companyOwnerInfoResult: {
        ...newCompanyOwnerInfoResult,
        [EnumCompanyOwnerInfoResult.dateOfBirth]: formatDate()(
          newCompanyOwnerInfoResult[EnumCompanyOwnerInfoResult.dateOfBirth]
        ),
      },
      bankingInfo: newBankingInfo,
      /** 公司登記文件 */
      ...filesToSerialObj(
        EnumCompanyInfoResult.registerUploadFile,
        newCompanyInfoResult[EnumCompanyInfoResult.registerUploadFile]
      ),
      /** 商店形象照片 */
      ...filesToSerialObj(
        EnumCompanyInfoResult.logoUploadFile,
        newCompanyInfoResult[EnumCompanyInfoResult.logoUploadFile]
      ),
      /** 店長名片(正反面) */
      ...filesToSerialObj(
        EnumCompanyOwnerInfoResult.idUploadFile,
        newCompanyOwnerInfoResult[EnumCompanyOwnerInfoResult.idUploadFile]
      ),
      /** 收款帳戶存摺影本 */
      ...filesToSerialObj(
        EnumBankingInfo.passbookCopy,
        newBankingInfo[EnumBankingInfo.passbookCopy],
        true
      ),
    };

    const response = await updateMerchantData(objToFormData(request)).unwrap();

    if (!response) return;
    const { msg, status } = response;
    showNotify({ title: msg, type: status === 0 ? "success" : "failure" });
    if (status === 0) {
      // getMerchantData();
      setPageType(PageTypeEnum.查看);
    }
  };

  // #region Tab
  const data: TabsProps["data"] = [
    {
      activeKey: EnumTab.companyInfoResult,
      title: "公司資訊",
      ...todoOrDown(isSubmitted, errors.companyInfoResult),
    },
    {
      activeKey: EnumTab.companyOwnerInfoResult,
      title: "店長與聯絡人資訊",
      ...todoOrDown(isSubmitted, errors.companyOwnerInfoResult),
    },
    {
      activeKey: EnumTab.bankingInfo,
      title: "變更收款帳戶",
      ...todoOrDown(isSubmitted, errors.bankingInfo),
    },
  ];

  // 檢核時切換到有錯誤的 tab
  useEffect(() => {
    if (isSubmitted && fieldErrorCount(errors) > 0) {
      const errorTab: Record<EnumTab, number> = {
        [EnumTab.companyInfoResult]: fieldErrorCount(errors.companyInfoResult),
        [EnumTab.companyOwnerInfoResult]: fieldErrorCount(
          errors.companyOwnerInfoResult
        ),
        [EnumTab.bankingInfo]: fieldErrorCount(errors.bankingInfo),
      };
      if (errorTab[activeKey] === 0) {
        if (errorTab[EnumTab.companyInfoResult] > 0)
          setActiveKey(EnumTab.companyInfoResult);
        else if (errorTab[EnumTab.companyOwnerInfoResult] > 0)
          setActiveKey(EnumTab.companyOwnerInfoResult);
        else if (errorTab[EnumTab.bankingInfo] > 0)
          setActiveKey(EnumTab.bankingInfo);
      }
    }
  }, [submitCount]);
  // #endregion Tab

  return (
    <>
      <form onSubmit={handleSubmit(handleSave)}>
        <TitleIcon
          icon={<i className="icon-Supplier-management" />}
          title="修改商店資料"
        >
          <BtnGroupFixBottom>
            <Button
              type="submit"
              variant={ButtonVariantEnum.warning}
              startIcon={<i className="icon-check" />}
            >
              儲存提交
            </Button>
            <Button
              variant={ButtonVariantEnum.default}
              startIcon={<i className="icon-arrow-left" />}
              onClick={() => setPageType(PageTypeEnum.查看)}
            >
              返回
            </Button>
          </BtnGroupFixBottom>
        </TitleIcon>
        <Rim className="has-collapse">
          <TabContainer activeKey={activeKey}>
            <Tabs
              data={data}
              activeKey={activeKey}
              onSelect={(newKey) => setActiveKey(newKey as EnumTab)}
            />
            <TabContent>
              <TabPane eventKey={data[0].activeKey}>
                {/* 公司資訊 */}
                <CompanyInfoSection formReturn={formReturn} />
              </TabPane>
              <TabPane eventKey={data[1].activeKey}>
                {/* 店長與聯絡人資訊 */}
                <CompanyOwnerInfoSection formReturn={formReturn} />
              </TabPane>
              <TabPane eventKey={data[2].activeKey}>
                {/* 變更收款帳戶 */}
                <BankingInfoSection formReturn={formReturn} />
              </TabPane>
            </TabContent>
          </TabContainer>
        </Rim>
      </form>
      <div className="remark">
        <h4 className="normal">提醒您： </h4>
        <ol className="list-num mb20">
          <li>
            變更相關資訊需經內部審核始可生效（一至三個工作天），謝謝您的等待與諒解。
          </li>
        </ol>
      </div>
    </>
  );
};

export default Edit;
