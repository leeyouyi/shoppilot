import { FormEvent, useState } from "react";
import TitleIcon from "components/TitleIcon";
import ButtonArea from "components/ButtonArea";
import ButtonVariantEnum from "ui-kit/Button/enum";
import Button from "ui-kit/Button";
import Rim from "components/CfForm/Rim";
import { TabContainer, TabContent, TabPane } from "react-bootstrap";
import Tabs from "components/Tabs";
import { useForm } from "react-hook-form";
import useNotify from "utils/useNotify";
import DivSX from "ui-kit/@emotion/DivSX";
import { useChangePasswordMutation } from "features/api/settingApi";
import { NotifyToastProps } from "components/NotifyToast";
import EnumTab from "./enum";
import ChangePwdSection from "./component/ChangePwdSection";
import { LoginPasswordFrom, useInitChangePwdMaster } from "./init";

const LoginPassword = (): JSX.Element => {
  const { showNotify } = useNotify();
  const [activeKey, setActiveKey] = useState(EnumTab.login);

  // #region hook-form changePwdMaster
  const initChangePwdMaster = useInitChangePwdMaster();
  const changePwdFormReturn = useForm<LoginPasswordFrom>({
    defaultValues: {
      master: initChangePwdMaster,
    },
  });
  const {
    handleSubmit: handleChangePwdSubmit,
    clearErrors: changePwdClearErrors,
    setValue,
  } = changePwdFormReturn;
  // #endregion hook-form changePwdMaster

  const initTabs = [{ activeKey: EnumTab.login, title: "登入密碼變更" }];

  // #region 修改密碼
  const [changePasswordMutation] = useChangePasswordMutation();

  const handleChangePwd = async (input: LoginPasswordFrom) => {
    const response = await changePasswordMutation(input.master).unwrap();
    if (!response) return;

    const { msg, status } = response;

    let notifyObj: Partial<NotifyToastProps> = {
      title: msg,
      type: status === 0 ? "success" : "failure",
      isGoLogin: status === 0,
    };
    if (status === 0) {
      notifyObj = {
        ...notifyObj,
        autohide: false,
        isGoLogin: true,
        title: (
          <>
            {msg}
            <p>請重新登入</p>
          </>
        ),
      };
    }
    showNotify(notifyObj);
  };
  // #endregion 修改密碼

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (activeKey === EnumTab.login) handleChangePwdSubmit(handleChangePwd)();
  };

  return (
    <>
      <TitleIcon
        icon={<i className="icon-authority-line" />}
        title="密碼設定"
      />
      <DivSX sx={{ display: "flex", justifyContent: "center" }}>
        <div style={{ width: "75%" }}>
          <form onSubmit={handleSubmit}>
            <Rim className="has-collapse">
              <TabContainer activeKey={activeKey}>
                <Tabs
                  data={initTabs}
                  activeKey={activeKey}
                  onSelect={(newKey) => {
                    setActiveKey(newKey as EnumTab);
                    changePwdClearErrors();
                  }}
                />
                <TabContent>
                  {initTabs.map((v) => (
                    <TabPane key={v.activeKey} eventKey={v.activeKey}>
                      {
                        // 登入密碼修改TAB
                        <ChangePwdSection formReturn={changePwdFormReturn} />
                      }
                    </TabPane>
                  ))}
                </TabContent>
              </TabContainer>
            </Rim>
            <ButtonArea>
              <Button
                variant={ButtonVariantEnum.default}
                startIcon={<i className="icon-redo" />}
                onClick={() => {
                  setValue("master", initChangePwdMaster);
                }}
              >
                清除
              </Button>
              <Button
                type="submit"
                startIcon={<i className="icon-check" />}
                variant={ButtonVariantEnum.warning}
              >
                儲存變更
              </Button>
            </ButtonArea>
          </form>
          <div className="remark">
            <h4 className="normal">提示說明</h4>
            <ol className="list-num mb20">
              <li>請輸入英數字，英文字母至少有一個大寫</li>
              <li>密碼長度 8(含)至20碼。</li>
              <li>新密碼不可與前4次相同。</li>
            </ol>
          </div>
        </div>
      </DivSX>
    </>
  );
};

export default LoginPassword;
