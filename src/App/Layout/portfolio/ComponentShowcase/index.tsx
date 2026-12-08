import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import TitleIcon from "components/TitleIcon";
import CfForm from "components/CfForm";
import Rim from "components/CfForm/Rim";
import ButtonArea from "components/ButtonArea";
import Table from "components/Table";
import { TableProps } from "components/Table/type";
import ConfirmDialog from "components/Dialog/ConfirmDialog";
import Radio from "components/Radio";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import Input from "ui-kit/Input";
import Tabs from "ui-kit/Tabs";
import { getErrorHelperText } from "consts";
import {
  FormPatternVerify,
  FormPatternVerifyEnum,
  FormVerify,
  FormVerifyEnum,
} from "enum/FormVerifyEnum";
import useNotify from "utils/useNotify";

// #region 範例資料
interface DemoForm {
  name: string;
  email: string;
  phone: string;
  plan: string;
}
interface DemoRow {
  id: string;
  sku: string;
  name: string;
  stock: number;
  price: string;
}
const PRODUCTS = ["手沖咖啡壺", "陶瓷馬克杯", "帆布托特包", "玻璃保鮮盒", "香氛蠟燭", "亞麻餐墊", "黃銅書籤", "保溫瓶"];
const rows: DemoRow[] = Array.from({ length: 23 }, (_, i) => ({
  id: String(i + 1),
  sku: `SKU-${String(1001 + i)}`,
  name: `${PRODUCTS[i % PRODUCTS.length]}（款式 ${String.fromCharCode(65 + (i % 4))}）`,
  stock: (i * 37) % 120,
  price: (300 + ((i * 113) % 900)).toLocaleString("en-US"),
}));
const columns: TableProps<DemoRow>["columns"] = [
  { field: "id", title: "項次" },
  { field: "sku", title: "商品編號" },
  { field: "name", title: "商品名稱" },
  { field: "stock", title: "庫存", sort: true },
  { field: "price", title: "售價" },
];
// #endregion

const snippetForm = `<CfForm
  rows={[{ fields: [
    { title: "姓名", required: true,
      child: <Input {...register("name", FormVerify.required)}
                    {...getErrorHelperText(errors.name)} /> },
    { title: "Email", required: true, child: <Input ... /> },
  ]}]}
/>`;
const snippetTable = `<Table
  data={rows}
  columns={columns}       // { field, title, sort? }
  renderCell={renderCell} // 客製欄位內容
  serverRender={false}    // true 時由 API 分頁
/>`;
const snippetNotify = `const { showNotify, apiNotify } = useNotify();
showNotify({ title: "已存檔", type: "success" });
// API 回應統一處理：status !== 0 自動跳出錯誤訊息
const { apiSuccess, data } = apiNotify(response.data);`;

/** 作品集：共用元件展示 */
const ComponentShowcase = (): JSX.Element => {
  const { showNotify } = useNotify();
  const [confirmShow, setConfirmShow] = useState(false);
  const [activeTab, setActiveTab] = useState("form");

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<DemoForm>({
    defaultValues: { name: "", email: "", phone: "", plan: "standard" },
  });

  const onSubmit = (v: DemoForm) => {
    showNotify({
      title: "表單驗證通過",
      message: `${v.name}（${v.email}）已送出。實際專案會在這裡呼叫 API。`,
      type: "success",
    });
  };

  const renderCell: TableProps<DemoRow>["renderCell"] = ({ field, row }) => {
    if (field === "stock") {
      const low = row.stock < 20;
      return (
        <span className={`status-pill ${low ? "is-warn" : "is-ok"}`}>
          {low ? `低庫存 ${row.stock}` : row.stock}
        </span>
      );
    }
    return undefined;
  };

  const tabData = useMemo(
    () => [
      { eventKey: "form", title: "表單 CfForm" },
      { eventKey: "table", title: "表格 Table" },
      { eventKey: "dialog", title: "訊息與對話框" },
    ],
    []
  );

  return (
    <>
      <TitleIcon
        icon={<i className="icon-list" />}
        title="共用元件展示"
        subTitle="以下皆為專案中實際使用的共用元件"
      />
      <Tabs
        data={tabData}
        activeKey={activeTab}
        onSelect={(k) => setActiveTab(String(k))}
      />

      {activeTab === "form" && (
        <section className="showcase-section">
          <p className="showcase-desc">
            <code>CfForm</code> 以「列 → 欄位」設定表單格線，桌機為左右對照、手機自動改為上下排列；
            驗證由 react-hook-form 處理，錯誤訊息統一透過 <code>getErrorHelperText</code> 顯示。
            試著直接按「送出」看看驗證效果。
          </p>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Rim>
              <CfForm
                rows={[
                  {
                    fields: [
                      {
                        title: "聯絡人姓名",
                        required: true,
                        child: (
                          <Input
                            placeholder="請輸入"
                            {...register("name", FormVerify[FormVerifyEnum.必填])}
                            {...getErrorHelperText(errors.name)}
                          />
                        ),
                      },
                      {
                        title: "Email",
                        required: true,
                        child: (
                          <Input
                            placeholder="name@example.com"
                            {...register("email", {
                              ...FormVerify[FormVerifyEnum.必填],
                              pattern: FormPatternVerify[FormPatternVerifyEnum.EMAIL],
                            })}
                            {...getErrorHelperText(errors.email)}
                          />
                        ),
                      },
                    ],
                  },
                  {
                    fields: [
                      {
                        title: "手機號碼",
                        child: (
                          <Input
                            placeholder="09xxxxxxxx"
                            {...register("phone", {
                              pattern: FormPatternVerify[FormPatternVerifyEnum.手機],
                            })}
                            {...getErrorHelperText(errors.phone)}
                          />
                        ),
                      },
                      {
                        title: "方案",
                        child: (
                          <Radio
                            {...register("plan")}
                            value={watch("plan")}
                            watchValue={() => watch("plan")}
                            options={[
                              { value: "basic", label: "基本" },
                              { value: "standard", label: "標準" },
                              { value: "pro", label: "進階" },
                            ]}
                          />
                        ),
                      },
                    ],
                  },
                ]}
              />
            </Rim>
            <ButtonArea>
              <Button
                variant={ButtonVariantEnum.default}
                startIcon={<i className="icon-redo" />}
                onClick={() => reset()}
              >
                清除
              </Button>
              <Button type="submit" startIcon={<i className="icon-check" />}>
                送出
              </Button>
            </ButtonArea>
          </form>
          <pre className="code-snippet">{snippetForm}</pre>
        </section>
      )}

      {activeTab === "table" && (
        <section className="showcase-section">
          <p className="showcase-desc">
            <code>Table</code> 支援前端分頁與伺服器分頁（<code>serverRender</code>）、欄位排序、
            勾選與 <code>renderCell</code> 客製欄位。這裡是 23 筆前端分頁的範例，點「庫存」標題可排序。
          </p>
          <Rim>
            <Table size="sm" data={rows} columns={columns} renderCell={renderCell} />
          </Rim>
          <pre className="code-snippet">{snippetTable}</pre>
        </section>
      )}

      {activeTab === "dialog" && (
        <section className="showcase-section">
          <p className="showcase-desc">
            全站訊息集中由 Redux <code>notifySlice</code> 管理，API 錯誤會在
            <code>apiNotify</code> 與 RTK Query 的 <code>baseQuery</code> 統一處理，頁面不需要各自寫錯誤提示。
          </p>
          <div className="sp-card">
            <div className="d-flex flex-wrap" style={{ gap: 10 }}>
              <Button
                startIcon={<i className="icon-checkmark-circle" />}
                onClick={() => showNotify({ title: "已存檔", type: "success" })}
              >
                成功訊息
              </Button>
              <Button
                variant={ButtonVariantEnum.default}
                startIcon={<i className="icon-sad" />}
                onClick={() =>
                  showNotify({
                    title: "與伺服器連線失敗，請稍後再試",
                    type: "failure",
                    autohide: false,
                  })
                }
              >
                錯誤訊息
              </Button>
              <Button
                variant={ButtonVariantEnum["primary-line"]}
                startIcon={<i className="icon-trash" />}
                onClick={() => setConfirmShow(true)}
              >
                確認對話框
              </Button>
            </div>
            <pre className="code-snippet">{snippetNotify}</pre>
          </div>
          <ConfirmDialog
            show={confirmShow}
            title="確認刪除"
            submitBtnText="刪除"
            cancelBtnText="取消"
            onHide={() => setConfirmShow(false)}
            onSubmit={(e) => {
              e.preventDefault();
              setConfirmShow(false);
              showNotify({ title: "已刪除（範例）", type: "success" });
            }}
          >
            確定要刪除「範例商品」嗎？刪除後無法復原。
          </ConfirmDialog>
        </section>
      )}
    </>
  );
};

export default ComponentShowcase;
