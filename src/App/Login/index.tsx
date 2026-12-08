import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useGetRememberQuery, useLoginMutation } from "features/api/loginApi";
import { useGetCaptchaMutation } from "features/api/commonApi";
import Base64Img from "components/Base64Img";
import { APP_FULL_NAME, APP_PATH, DEMO_ACCOUNT, HOME_PATH } from "config";
import { useAppDispatch } from "store/hooks";
import { setLoginInfo } from "features/loginInfo/loginInfoSlice";
import { EnumMaster, LoginForm, LoginState, nameMaster } from "./init";
import { LoginErrorDiv } from "./style";

const Login = (): JSX.Element => {
  const navigate = useNavigate();
  const [loginMutation, { isLoading }] = useLoginMutation();
  const [getCaptcha] = useGetCaptchaMutation();
  const val = localStorage.getItem("rbif") || "";

  const { data: rbif, refetch } = useGetRememberQuery(val);
  const dispatch = useAppDispatch();

  const initState: LoginState = {
    master: {
      [EnumMaster.taxIdNumber]: DEMO_ACCOUNT.taxIdNumber,
      [EnumMaster.memberId]: DEMO_ACCOUNT.memberId,
      [EnumMaster.userId]: DEMO_ACCOUNT.userId,
      [EnumMaster.securePwd]: DEMO_ACCOUNT.securePwd,
      [EnumMaster.rememberUserId]: false,
      [EnumMaster.answer]: "",
    },
    showPwd: true,
    pwdShow: false,
    errorMsg: "",
    captchaObj: { id: "", imgBuffer: "" },
  };

  const [showPwd, setShowPwd] = useState(initState.showPwd);
  const [errorMsg, setErrorMsg] = useState(initState.errorMsg);
  const [captchaObj, setCaptchaObj] = useState(initState.captchaObj);

  const formReturn = useForm<LoginForm>({
    defaultValues: {
      master: initState.master,
    },
  });
  const {
    getValues,
    handleSubmit,
    register,
    setValue,
    formState: { errors },
  } = formReturn;
  const master = getValues("master");
  const errorsRoot = errors.master;

  /** 取得驗證圖資料 */
  const getCaptchaData = async () => {
    const response = await getCaptcha().unwrap();
    setCaptchaObj(response.data);
    setValue(nameMaster(EnumMaster.answer), "");
  };

  const handleLogin = async (input: LoginForm) => {
    const { master: inputMaster } = input;
    if (!isLoading) {
      const req = {
        ...inputMaster,
        id: captchaObj.id,
        userInfo: !master[EnumMaster.rememberUserId] ? val : undefined,
      };
      const response = await loginMutation(req).unwrap();

      if (response.status === 0) {
        dispatch(setLoginInfo(response.data));
        const { userInfo } = response.data;
        if (userInfo === null) {
          localStorage.removeItem("rbif");
        } else {
          localStorage.setItem("rbif", String(userInfo));
        }

        navigate(APP_PATH + HOME_PATH);
      } else {
        // 失敗重新取
        getCaptchaData();
        setErrorMsg(response.msg);
      }
    }
  };

  const onTogglePwd = () => {
    setShowPwd((prev) => !prev);
  };

  useEffect(() => {
    getCaptchaData();
    refetch();
  }, []);

  useEffect(() => {
    if (rbif?.status === 0) {
      const { memberId, taxIdNumber, userId } = rbif.data;
      const mapMaster = {
        ...master,
        memberId,
        taxIdNumber,
        userId,
        rememberUserId: true,
      };
      setValue("master", mapMaster);
    }
  }, [rbif]);

  return (
    <>
      <div className="login-page">
        <div className="login-brand">
          <div className="login-brand-inner">
            <div className="login-logo">
              <img src="images/logo.svg" alt="" width={44} height={44} />
              <span>{APP_FULL_NAME}</span>
            </div>
            <h1 className="login-headline">
              把訂單、退貨與對帳
              <br />
              放進同一個後台
            </h1>
            <p className="login-sub">
              React 18 + TypeScript + Redux Toolkit 打造的商家管理系統 Demo，
              資料由瀏覽器內的模擬後端提供，可以放心操作。
            </p>
            <img
              className="login-illustration"
              src="images/login-illustration.svg"
              alt=""
            />
          </div>
        </div>
          <div className="login-panel">
            <h2 className="login-title">登入商家後台</h2>
            <div className="login-demo-hint">
              <i className="icon-info" /> Demo 帳號已預先填好，輸入圖片中的
              4 位數驗證碼即可登入。
            </div>
            <form onSubmit={handleSubmit(handleLogin)}>
              <div
                className={`form-group ${
                  errorsRoot?.[EnumMaster.taxIdNumber] ? "has-error" : ""
                }`}
              >
                <div className="input-group input-group-lg">
                  <span className="input-group-addon">
                    <i className="icon-Vendor" />
                  </span>
                  <input
                    className="form-control"
                    placeholder="請輸入公司統編"
                    type="text"
                    maxLength={11}
                    {...register(nameMaster(EnumMaster.taxIdNumber), {
                      required: "請輸入公司統編",
                      minLength: {
                        value: 8,
                        message: "請輸入 8 個字元。",
                      },
                      maxLength: { value: 8, message: "最多輸入 8 個字元。" },
                    })}
                  />
                </div>
                <span className="help-block">
                  {errorsRoot?.[EnumMaster.taxIdNumber] &&
                    errorsRoot?.[EnumMaster.taxIdNumber]?.message}
                </span>
              </div>

              <div
                className={`form-group ${
                  errorsRoot?.[EnumMaster.memberId] ? "has-error" : ""
                }`}
              >
                <div className="input-group input-group-lg">
                  <span className="input-group-addon">
                    <i className="icon-store" />
                  </span>
                  <input
                    className="form-control"
                    placeholder="請輸入商店代號"
                    type="text"
                    {...register(nameMaster(EnumMaster.memberId), {
                      required: "請輸入商店代號",
                    })}
                  />
                </div>
                <span className="help-block">
                  {errorsRoot?.[EnumMaster.memberId] &&
                    errorsRoot?.[EnumMaster.memberId]?.message}
                </span>
              </div>

              <div
                className={`form-group ${
                  errorsRoot?.[EnumMaster.userId] ? "has-error" : ""
                }`}
              >
                <div className="input-group input-group-lg">
                  <span className="input-group-addon">
                    <i className="icon-people" />
                  </span>
                  <input
                    className="form-control"
                    placeholder="請輸入使用者代號"
                    maxLength={15}
                    {...register(nameMaster(EnumMaster.userId), {
                      required: "請輸入使用者代號",
                      maxLength: { value: 15, message: "最多輸入 15 個字元。" },
                    })}
                  />
                </div>
                <span className="help-block">
                  {errorsRoot?.[EnumMaster.userId] &&
                    errorsRoot?.[EnumMaster.userId]?.message}
                </span>
              </div>

              <div
                className={`form-group ${
                  errorsRoot?.[EnumMaster.securePwd] ? "has-error" : ""
                }`}
              >
                <div className="input-group input-group-lg">
                  <span className="input-group-addon">
                    <i className=" icon-lock" />
                  </span>
                  <input
                    id="password-2"
                    className="form-control"
                    placeholder="請輸入密碼"
                    type={showPwd ? "password" : "text"}
                    {...register(nameMaster(EnumMaster.securePwd), {
                      required: "請輸入密碼。",
                    })}
                  />
                  <span className="input-group-addon">
                    <div
                      onClick={onTogglePwd}
                      onKeyDown={() => {}}
                      role="button"
                      tabIndex={0}
                    >
                      <i
                        className={
                          showPwd
                            ? "icon-hide toggle-password"
                            : "icon-hide toggle-password icon-eye-2"
                        }
                      />
                    </div>
                  </span>
                </div>
                <span className="help-block">
                  {errorsRoot?.[EnumMaster.securePwd] &&
                    errorsRoot?.[EnumMaster.securePwd]?.message}
                </span>
              </div>

              <div
                className={`form-group ${
                  errorsRoot?.[EnumMaster.answer] ? "has-error" : ""
                }`}
              >
                <div className="input-group input-group-lg">
                  <span className="input-group-addon">
                    <i className=" icon-key" />
                  </span>
                  <input
                    maxLength={4}
                    minLength={4}
                    className="form-control"
                    placeholder="請輸入驗證碼"
                    type="text"
                    {...register(nameMaster(EnumMaster.answer), {
                      required: "請輸入驗證碼",
                      minLength: {
                        value: 4,
                        message: "請輸入 4 個字元。",
                      },
                      maxLength: { value: 4, message: "最多 4 個字元。" },
                    })}
                  />
                  <span className="input-group-addon code">
                    <Base64Img
                      className="img-thumbnail"
                      data={captchaObj.imgBuffer}
                      style={{ height: "39px" }}
                    />
                  </span>
                  <span className="input-group-addon">
                    <div
                      onClick={() => {
                        getCaptchaData();
                      }}
                      onKeyDown={() => {}}
                      role="button"
                      tabIndex={0}
                    >
                      <i className=" icon-sync" />
                    </div>
                  </span>
                </div>
                <span className="help-block">
                  {errorsRoot?.[EnumMaster.answer] &&
                    errorsRoot?.[EnumMaster.answer]?.message}
                </span>
              </div>

              <div className="row gap20">
                {/* 無註冊按鈕，故從5+7，變成12滿版 */}
                <div className="col-12">
                  <button
                    className="btn btn-lg btn-block btn-primary"
                    type="submit"
                    disabled={isLoading}
                  >
                    登入
                  </button>
                </div>
              </div>
              <LoginErrorDiv>{errorMsg}</LoginErrorDiv>
              <div className="div-tb">
                <div className="td">
                  <div className="checkbox ">
                    <input
                      id="checkbox5"
                      type="checkbox"
                      style={{
                        display: "inline",
                        position: "static",
                        marginLeft: "0px",
                      }}
                      {...register(nameMaster(EnumMaster.rememberUserId))}
                    />
                    <label htmlFor="checkbox5" className="pos-ab">
                      記住使用者代號
                    </label>
                  </div>
                </div>

              </div>
            </form>
          </div>
      </div>
    </>
  );
};

export default Login;
