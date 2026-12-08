import { Dispatch, SetStateAction } from "react";
import TitleIcon from "components/TitleIcon";
import CfForm from "components/CfForm";
import Rim from "components/CfForm/Rim";
import EpageType from "enum/EpageType";
import Link from "components/Link";
import {
  EnumCompanyInfoResult,
  IcompanyInfoResult,
} from "features/api/merchantApi/type";
import { FormText } from "react-bootstrap";

interface CompanyInfoSectionProps {
  _pageType: [EpageType, Dispatch<SetStateAction<EpageType>>];
  companyInfoResult: IcompanyInfoResult;
}

/** 基本資料 - 詳細資料 - 基本資料 */
const CompanyInfoSection = (props: CompanyInfoSectionProps): JSX.Element => {
  const {
    // _pageType: [, setPageType],
    _pageType: [,],
    companyInfoResult,
  } = props;

  return (
    <>
      <TitleIcon
        icon={<i className="icon-Supplier-management" />}
        title={
          <>
            基本資料{`  `}
            <small className="text-muted">
              *如有變更基本資料之需求，請洽詢服務之業務窗口申請辦理
            </small>
          </>
        }
      >
        {/* <BtnGroupFixBottom>
          <Button
            startIcon={<i className="icon-Write" />}
            onClick={() => setPageType(PageTypeEnum.編輯)}
          >
            修改資料
          </Button>
        </BtnGroupFixBottom> */}
      </TitleIcon>
      <Rim>
        <CfForm
          rows={[
            {
              fields: [
                {
                  title: "商店代號",
                  child: companyInfoResult[EnumCompanyInfoResult.memberId],
                },
                {
                  title: "品牌名稱",
                  child: companyInfoResult[EnumCompanyInfoResult.marketingName],
                },
              ],
            },
            {
              fields: [
                {
                  title: "公司名稱",
                  child: companyInfoResult[EnumCompanyInfoResult.merchantName],
                },
                {
                  title: "公司英文名稱",
                  child:
                    companyInfoResult[
                      EnumCompanyInfoResult.merchantEnglishName
                    ],
                },
              ],
            },
            {
              fields: [
                {
                  title: "統一編號",
                  child: companyInfoResult[EnumCompanyInfoResult.taxIdNumber],
                },
                {
                  title: "電話號碼",
                  child:
                    companyInfoResult[EnumCompanyInfoResult.companyPhoneNumber],
                },
              ],
            },
            {
              fields: [
                {
                  title: "客服郵件信箱",
                  child:
                    companyInfoResult[
                      EnumCompanyInfoResult.customerServieEmailAddress
                    ],
                },
                {
                  title: "帳務郵件信箱",
                  child: (
                    <>
                      {
                        companyInfoResult[
                          EnumCompanyInfoResult.emailAddressForReceipt
                        ]
                      }
                      <div>
                        <FormText muted>(平台服務費發票收件信箱)</FormText>
                      </div>
                    </>
                  ),
                },
              ],
            },
            {
              fields: [
                {
                  title: "公司登記地址",
                  child:
                    companyInfoResult[
                      EnumCompanyInfoResult.companyRegisterAddress
                    ],
                },
                {
                  title: "營業地址",
                  child:
                    companyInfoResult[
                      EnumCompanyInfoResult.companyBusinessAddress
                    ],
                },
              ],
            },
            {
              fields: [
                {
                  title: "店鋪類型",
                  child:
                    companyInfoResult[EnumCompanyInfoResult.industryTypeName],
                },
                {
                  title: "官網",
                  child: (
                    <Link
                      href={companyInfoResult[EnumCompanyInfoResult.webAddress]}
                    />
                  ),
                },
              ],
            },
            {
              fields: [
                {
                  title: "主要商品類別",
                  child:
                    companyInfoResult[
                      EnumCompanyInfoResult.industryTypeDetailsName
                    ],
                },
                {
                  title: "商品子類別",
                  child:
                    companyInfoResult[
                      EnumCompanyInfoResult.businessSubTypeName
                    ],
                },
              ],
            },
          ]}
        />
      </Rim>
    </>
  );
};

export default CompanyInfoSection;
