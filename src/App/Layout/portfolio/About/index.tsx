import { Link } from "react-router-dom";
import TitleIcon from "components/TitleIcon";
import Button from "ui-kit/Button";
import ButtonVariantEnum from "ui-kit/Button/enum";
import { EnumRouter } from "App/consts";
import { APP_PATH, SOURCE_URL } from "config";
import { resetDb } from "mock/db";
import useNotify from "utils/useNotify";

const LAYERS: [string, string, string][] = [
  ["頁面 Page", "src/App/Layout/project/*", "查詢區 + 結果區 + 明細 Dialog 的固定拆法，表單狀態集中在 react-hook-form"],
  ["共用元件", "src/components、src/ui-kit", "CfForm 表單格線、Table、Pagination、Dialog、權限樹 MenuSelectTree…"],
  ["API 模組", "src/features/api/*", "RTK Query injectEndpoints 依業務拆檔，型別與欄位 Enum 放在同層 type.ts"],
  ["共用 baseQuery", "features/api/emptySplitApi.ts", "Loading 計數、401 自動換 token（Mutex 防重複）、錯誤訊息集中處理"],
  ["狀態管理", "src/store、features/*Slice", "Redux Toolkit + redux-persist，保存登入資訊與全域通知"],
  ["模擬後端", "src/mock/*", "Demo 專用：以 fetchFn / Axios adapter 攔截請求，頁面與 API 模組完全不改"],
];

const HIGHLIGHTS = [
  "查詢頁面採「Master 表單 + Detail 清單」雙 useForm 設計，分頁、排序、條件保留都在同一份 state 裡，換頁不會遺失查詢條件。",
  "API 層統一回應格式 { status, msg, data }，搭配 apiNotify 與 baseQuery 的錯誤處理，頁面只寫成功流程。",
  "權限樹以 parent / child 節點勾選連動（全選、半選、取消時回推父層），同一個元件同時用在「角色預設權限」與「人員權限」。",
  "CfForm 以設定檔描述表單列與欄位，同一份設定在桌機是左右對照表格、在手機自動改為上下排列。",
  "Demo 版以 RTK Query 的 fetchFn 與 Axios adapter 注入 mock，證明 API 抽象層設計得夠乾淨：換掉傳輸層，頁面一行都不用動。",
];

const TECH = ["React 18", "TypeScript", "Redux Toolkit / RTK Query", "React Router 6", "react-hook-form", "React-Bootstrap", "Recharts", "date-fns", "Vite", "SCSS"];

/** 作品集：關於這個專案 */
const About = (): JSX.Element => {
  const { showNotify } = useNotify();

  const handleReset = () => {
    resetDb();
    showNotify({ title: "Demo 資料已重置", message: "訂單、人員與權限已回到初始狀態。", type: "success" });
  };

  return (
    <>
      <TitleIcon icon={<i className="icon-info" />} title="關於這個專案" />
      <div className="about-hero">
        <h1>ShopPilot 商家後台</h1>
        <p>
          以 React + TypeScript 開發的商家管理系統，涵蓋訂單查詢、退貨、對帳、商店資料與多層級權限管理。
          這個 Demo 不需要後端，所有 API 由瀏覽器內的模擬後端回應，可以放心新增、修改與退貨。
        </p>
        <div className="about-hero-actions">
          <a className="btn btn-light" href={SOURCE_URL} target="_blank" rel="noreferrer">
            <i className="icon-exit-up mr-1" /> 查看原始碼
          </a>
          <Link className="btn btn-outline-light" to={APP_PATH + EnumRouter.元件展示}>
            <i className="icon-list mr-1" /> 共用元件展示
          </Link>
        </div>
      </div>

      <div className="about-disclaimer">
        本專案改編自我在前公司參與開發的內部系統：保留我負責的前端架構、共用元件與頁面模式，
        品牌、業務流程、欄位與所有資料皆已替換為虛構內容，與任何真實公司無關。
      </div>

      <div className="sp-grid sp-grid-4">
        <div className="sp-card stat-card">
          <span className="stat-label">頁面</span>
          <span className="stat-value">12</span>
          <span className="stat-note">含 2 個作品集說明頁</span>
        </div>
        <div className="sp-card stat-card">
          <span className="stat-label">模擬 API</span>
          <span className="stat-value">40+</span>
          <span className="stat-note">RTK Query + Axios 兩種呼叫方式</span>
        </div>
        <div className="sp-card stat-card">
          <span className="stat-label">共用元件</span>
          <span className="stat-value">30+</span>
          <span className="stat-note">表單、表格、對話框、樹狀選單…</span>
        </div>
        <div className="sp-card stat-card">
          <span className="stat-label">後端</span>
          <span className="stat-value">0</span>
          <span className="stat-note">純前端，可部署 GitHub Pages</span>
        </div>
      </div>

      <div className="sp-grid sp-grid-2">
        <div className="sp-card">
          <div className="sp-card-title">架構分層</div>
          <ul className="layer-list">
            {LAYERS.map(([name, path, desc]) => (
              <li key={name}>
                <span className="layer-name">{name}</span>
                <span>
                  <code>{path}</code>
                  <br />
                  {desc}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="sp-card">
          <div className="sp-card-title">設計重點</div>
          <ul className="feature-list">
            {HIGHLIGHTS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sp-grid sp-grid-2">
        <div className="sp-card">
          <div className="sp-card-title">試試看</div>
          <ol className="try-steps">
            <li>
              到 <Link to={APP_PATH + EnumRouter.訂單查詢}>訂單查詢</Link> 搜尋近 30 天訂單，點右側眼睛圖示看明細與訂單歷程。
            </li>
            <li>
              到 <Link to={APP_PATH + EnumRouter.退貨申請}>退貨申請</Link> 勾選幾筆「尚未退貨」的訂單批次退貨，操作密碼是 <strong>0000</strong>。
            </li>
            <li>
              到 <Link to={APP_PATH + EnumRouter.人員權限設定}>人員權限設定</Link> 編輯 staff01 的功能選單並存檔，再用不同角色檢視差異。
            </li>
            <li>
              到 <Link to={APP_PATH + EnumRouter.對帳明細查詢}>對帳明細查詢</Link> 點明細，下載 CSV 對帳報表。
            </li>
            <li>把視窗縮到手機寬度，看看表單與選單的響應式排版。</li>
          </ol>
        </div>
        <div className="sp-card">
          <div className="sp-card-title">技術</div>
          <div className="tag-list mb-3">
            {TECH.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <div className="sp-card-title">Demo 資料</div>
          <p className="showcase-desc mb-2">
            所有變更只存在這個瀏覽器分頁（sessionStorage），關閉分頁即消失。想重來可以直接重置：
          </p>
          <Button
            variant={ButtonVariantEnum.default}
            startIcon={<i className="icon-redo" />}
            onClick={handleReset}
          >
            重置 Demo 資料
          </Button>
        </div>
      </div>
    </>
  );
};

export default About;
