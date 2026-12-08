/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * 瀏覽器內的虛構資料庫
 * - 所有資料皆為虛構，僅供 Demo 使用
 * - 寫入後存到 sessionStorage，重新整理不會遺失；關閉分頁或按「重置 Demo 資料」即回到初始狀態
 */
import { addDays, format } from "date-fns";
import { daysAgo, fmtDate, fmtDateTime, pick, seeded } from "./utils";

const STORAGE_KEY = "shoppilot-demo-db";
const SESSION_KEY = "shoppilot-demo-session";

export const TAX_ID = "90000001";
export const MEMBER_IDS = ["SP-0001", "SP-0002"];
export const DEMO_PASSWORD = "demo1234";
export const DEMO_OP_PASSWORD = "0000";

// #region 代碼表
export const PAYMENT_TYPES = [
  { paymentType: "1", paymentTypeName: "信用卡" },
  { paymentType: "2", paymentTypeName: "行動支付" },
  { paymentType: "3", paymentTypeName: "ATM 轉帳" },
  { paymentType: "4", paymentTypeName: "超商取貨付款" },
];
export const CHANNELS = [
  { value: "WEB", label: "品牌官網" },
  { value: "APP", label: "購物 App" },
  { value: "POS", label: "實體門市" },
];
export const ORDER_STATUS = [
  { key: "0", value: "全部" },
  { key: "1", value: "已付款" },
  { key: "6", value: "部份退貨" },
  { key: "4", value: "已退貨" },
  { key: "2", value: "付款失敗" },
];
export const RETURN_STATUS = [
  { key: "0", value: "全部" },
  { key: "5", value: "尚未退貨" },
  { key: "3", value: "退貨處理中" },
  { key: "4", value: "退貨(取消)完成" },
  { key: "2", value: "退貨(取消)失敗" },
];
export const statusName = (code: string) =>
  ORDER_STATUS.find((s) => s.key === code)?.value || "";
export const returnStatusName = (code: string) =>
  RETURN_STATUS.find((s) => s.key === code)?.value || "";

export const CITIES = [
  { cityCodeId: "1", code: "A", cityName: "晴川市" },
  { cityCodeId: "2", code: "B", cityName: "雲港市" },
  { cityCodeId: "3", code: "C", cityName: "松嶺縣" },
];
export const TOWNS: Record<string, { townCode: string; townName: string; mailCode: string }[]> = {
  A: [
    { townCode: "A01", townName: "中山區", mailCode: "901" },
    { townCode: "A02", townName: "河濱區", mailCode: "902" },
    { townCode: "A03", townName: "文昌區", mailCode: "903" },
  ],
  B: [
    { townCode: "B01", townName: "港口區", mailCode: "911" },
    { townCode: "B02", townName: "燈塔區", mailCode: "912" },
  ],
  C: [
    { townCode: "C01", townName: "松林鄉", mailCode: "921" },
    { townCode: "C02", townName: "嶺頂鄉", mailCode: "922" },
  ],
};
export const BANKS = [
  { bankCode: "901", bankName: "示範商業銀行" },
  { bankCode: "902", bankName: "範例聯合銀行" },
  { bankCode: "903", bankName: "虛構信用合作社" },
];
export const BRANCHES: Record<string, { swiftCode: string; branchFinancialInstitutionsName: string }[]> = {
  "901": [
    { swiftCode: "9010001", branchFinancialInstitutionsName: "總行營業部" },
    { swiftCode: "9010002", branchFinancialInstitutionsName: "河濱分行" },
  ],
  "902": [
    { swiftCode: "9020001", branchFinancialInstitutionsName: "營業部" },
    { swiftCode: "9020002", branchFinancialInstitutionsName: "港口分行" },
  ],
  "903": [{ swiftCode: "9030001", branchFinancialInstitutionsName: "本社" }],
};
export const CATEGORIES = [
  { code: "01", item: "生活選物" },
  { code: "02", item: "服飾配件" },
  { code: "03", item: "食品飲料" },
];
export const SUB_CATEGORIES: Record<string, { subCode: string; subItem: string }[]> = {
  "01": [
    { subCode: "0101", subItem: "廚房餐具" },
    { subCode: "0102", subItem: "居家香氛" },
    { subCode: "0103", subItem: "文具小物" },
  ],
  "02": [
    { subCode: "0201", subItem: "包款" },
    { subCode: "0202", subItem: "飾品" },
  ],
  "03": [
    { subCode: "0301", subItem: "咖啡茶飲" },
    { subCode: "0302", subItem: "烘焙點心" },
  ],
};
// #endregion

// #region 選單（側邊選單 + 權限樹共用）
export interface MenuGroup {
  id: string;
  name: string;
  icon: string;
  /** 作品集說明群組不納入權限設定 */
  portfolio?: boolean;
  children: { id: string; name: string; path: string }[];
}
export const MENU: MenuGroup[] = [
  {
    id: "g1",
    name: "營運總覽",
    icon: "icon-home",
    children: [
      { id: "g1-1", name: "營運儀表板", path: "Dashboard" },
      { id: "g1-2", name: "訊息公告", path: "System/Announcement" },
    ],
  },
  {
    id: "g2",
    name: "商店資訊",
    icon: "icon-store",
    children: [{ id: "g2-1", name: "商店資料", path: "Store/Profile" }],
  },
  {
    id: "g3",
    name: "訂單管理",
    icon: "icon-bill",
    children: [
      { id: "g3-1", name: "訂單查詢", path: "Order/Query" },
      { id: "g3-2", name: "退貨申請", path: "Order/Return" },
    ],
  },
  {
    id: "g4",
    name: "營收對帳",
    icon: "icon-subsidy",
    children: [{ id: "g4-1", name: "對帳明細查詢", path: "Finance/Statement" }],
  },
  {
    id: "g5",
    name: "管理設定",
    icon: "icon-authority-line",
    children: [
      { id: "g5-1", name: "登入密碼設定", path: "Setting/ResetPassword" },
      { id: "g5-2", name: "登入紀錄", path: "Setting/LoginRecord" },
      { id: "g5-3", name: "預設選單權限", path: "Setting/AuthSetting" },
      { id: "g5-4", name: "人員權限設定", path: "Setting/UserSetting" },
    ],
  },
  {
    id: "g6",
    name: "作品集說明",
    icon: "icon-info",
    portfolio: true,
    children: [
      { id: "g6-1", name: "共用元件展示", path: "Portfolio/Components" },
      { id: "g6-2", name: "關於這個專案", path: "Portfolio/About" },
    ],
  },
];
export const PERMISSION_IDS = MENU.filter((g) => !g.portfolio).flatMap((g) =>
  g.children.map((c) => c.id)
);
// #endregion

// #region 型別
export interface OrderHistory {
  transactionId: string;
  type: number;
  typeName: string;
  responseStatus: string;
  responseCode: string;
  responseCodeDescription: string;
  refundAmount: number;
  createAt: string;
  actionSuccess: boolean;
}
export interface Order {
  orderNo: string;
  merchantOrderNo: string;
  memberId: string;
  channel: string;
  paymentType: string;
  createdAt: string;
  updatedAt: string;
  amount: number;
  refunded: number;
  status: string;
  returnStatus: string;
  returnDate: string;
  returnMemo: string;
  items: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  invoice: string;
  shipStatus: string;
  trackingNo: string;
  memo: string;
  history: OrderHistory[];
}
export interface User {
  memberId: string;
  userId: string;
  email: string;
  mobilePhoneNo: string;
  roleId: string;
  updateDate: string;
  permissions: string[];
}
export interface Role {
  roleId: string;
  role: string;
  permissions: string[];
}
export interface Db {
  version: number;
  password: string;
  passwordChangedAt: string;
  merchant: any;
  orders: Order[];
  users: User[];
  roles: Role[];
  loginRecords: any[];
  notifications: any[];
}
// #endregion

// #region seed
const FIRST = ["王", "林", "陳", "張", "李", "吳", "周", "許", "鄭", "謝"];
const GIVEN = ["小安", "雨晴", "子豪", "品妤", "冠廷", "怡君", "柏翰", "欣妍", "宥廷", "思妤"];
const PRODUCTS = [
  ["手沖咖啡壺 600ml", 1280],
  ["陶瓷馬克杯（霧白）", 450],
  ["帆布托特包", 890],
  ["玻璃保鮮盒三件組", 690],
  ["香氛蠟燭（雪松）", 760],
  ["亞麻餐墊兩入", 520],
  ["黃銅書籤", 320],
  ["耳掛咖啡 10 入", 350],
  ["手作司康禮盒", 580],
  ["不鏽鋼保溫瓶", 980],
] as const;
const SHIP = ["待出貨", "已出貨", "配送中", "已送達"];

const seedOrders = (): Order[] => {
  const rand = seeded(20241208);
  const orders: Order[] = [];
  for (let i = 0; i < 320; i++) {
    const day = Math.floor(rand() * 75);
    const created = daysAgo(day, 8 + Math.floor(rand() * 13), Math.floor(rand() * 60));
    const n = 1 + Math.floor(rand() * 3);
    const chosen = Array.from({ length: n }, () => pick(rand, [...PRODUCTS]));
    const amount = chosen.reduce((s, p) => s + p[1], 0) + (rand() > 0.6 ? 80 : 0);
    const paymentType = pick(rand, ["1", "1", "1", "2", "2", "3", "4"]);
    const failed = rand() < 0.05;
    let refunded = 0;
    let status = failed ? "2" : "1";
    let returnStatus = "5";
    let returnDate = "";
    const history: OrderHistory[] = [
      {
        transactionId: `EV${format(created, "yyMMdd")}${String(i).padStart(4, "0")}1`,
        type: 1,
        typeName: "付款",
        responseStatus: failed ? "F" : "S",
        responseCode: failed ? "05" : "00",
        responseCodeDescription: failed ? "付款逾時" : "",
        refundAmount: 0,
        createAt: fmtDateTime(created),
        actionSuccess: !failed,
      },
    ];
    const r = rand();
    if (!failed && day > 3 && r < 0.12) {
      refunded = amount;
      status = "4";
      returnStatus = "4";
    } else if (!failed && day > 3 && r < 0.2) {
      refunded = chosen[0][1];
      status = "6";
      returnStatus = "4";
    } else if (!failed && r < 0.235) {
      returnStatus = "3";
    }
    if (refunded > 0 || returnStatus === "3") {
      const rd = addDays(created, 1 + Math.floor(rand() * 3));
      returnDate = fmtDateTime(rd);
      history.push({
        transactionId: `EV${format(rd, "yyMMdd")}${String(i).padStart(4, "0")}2`,
        type: 2,
        typeName: returnStatus === "3" ? "退貨申請" : "退貨",
        responseStatus: "S",
        responseCode: "00",
        responseCodeDescription: "",
        refundAmount: refunded,
        createAt: fmtDateTime(rd),
        actionSuccess: true,
      });
    }
    const name = pick(rand, FIRST) + pick(rand, GIVEN);
    orders.push({
      orderNo: `SP${format(created, "yyMMdd")}${String(1000 + i).padStart(4, "0")}`,
      merchantOrderNo: `${pick(rand, ["WEB", "APP", "POS"])}-${String(50000 + i * 7)}`,
      memberId: rand() > 0.25 ? MEMBER_IDS[0] : MEMBER_IDS[1],
      channel: pick(rand, ["WEB", "WEB", "APP", "POS"]),
      paymentType,
      createdAt: fmtDateTime(created),
      updatedAt: history[history.length - 1].createAt,
      amount,
      refunded,
      status,
      returnStatus: failed ? "0" : returnStatus,
      returnDate,
      returnMemo: refunded > 0 ? "顧客反映商品尺寸不合" : "",
      items: chosen.map((p) => p[0]).join("、"),
      customerName: name,
      customerEmail: `customer${100 + i}@example.com`,
      customerPhone: `09${String(10000000 + Math.floor(rand() * 89999999)).slice(0, 8)}`,
      invoice: failed ? "" : `ZZ${String(10000000 + i * 37).slice(0, 8)}`,
      shipStatus: failed ? "—" : day < 2 ? "待出貨" : pick(rand, SHIP.slice(1)),
      trackingNo: failed ? "" : `TRK${String(700000 + i * 13)}`,
      memo: rand() > 0.8 ? "請於平日配送" : "",
      history,
    });
  }
  return orders.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
};

const seedUsers = (): User[] => [
  {
    memberId: MEMBER_IDS[0],
    userId: "demo",
    email: "demo@shoppilot.example",
    mobilePhoneNo: "0900000001",
    roleId: "1",
    updateDate: fmtDate(daysAgo(120)),
    permissions: [...PERMISSION_IDS],
  },
  {
    memberId: MEMBER_IDS[0],
    userId: "manager01",
    email: "manager01@shoppilot.example",
    mobilePhoneNo: "0900000002",
    roleId: "2",
    updateDate: fmtDate(daysAgo(40)),
    permissions: ["g1-1", "g1-2", "g2-1", "g3-1", "g3-2", "g4-1", "g5-1", "g5-2"],
  },
  {
    memberId: MEMBER_IDS[0],
    userId: "staff01",
    email: "staff01@shoppilot.example",
    mobilePhoneNo: "0900000003",
    roleId: "3",
    updateDate: fmtDate(daysAgo(12)),
    permissions: ["g1-1", "g1-2", "g3-1", "g5-1"],
  },
  {
    memberId: MEMBER_IDS[1],
    userId: "popup01",
    email: "popup01@shoppilot.example",
    mobilePhoneNo: "0900000004",
    roleId: "3",
    updateDate: fmtDate(daysAgo(5)),
    permissions: ["g1-1", "g3-1", "g3-2"],
  },
];

const seedRoles = (): Role[] => [
  { roleId: "1", role: "最高管理員", permissions: [...PERMISSION_IDS] },
  {
    roleId: "2",
    role: "管理員",
    permissions: ["g1-1", "g1-2", "g2-1", "g3-1", "g3-2", "g4-1", "g5-1", "g5-2"],
  },
  { roleId: "3", role: "使用者", permissions: ["g1-1", "g1-2", "g3-1", "g5-1"] },
];

const seedLoginRecords = () => {
  const rand = seeded(7);
  return Array.from({ length: 36 }, (_, i) => {
    const d = daysAgo(Math.floor(i * 1.7), 9 + (i % 9), (i * 13) % 60);
    const failed = rand() < 0.1;
    return {
      loginTime: fmtDateTime(d),
      device: pick(rand, ["Chrome / macOS", "Edge / Windows", "Safari / iOS", "Chrome / Android"]),
      ip: `203.0.113.${10 + Math.floor(rand() * 200)}`,
      loginStatus: failed ? "失敗（驗證碼錯誤）" : "成功",
      memberId: MEMBER_IDS[0],
      userId: pick(rand, ["demo", "demo", "manager01", "staff01"]),
    };
  });
};

const seedNotifications = () => [
  { id: 1, notifyTime: fmtDateTime(daysAgo(1, 9)), category: "2", content: "【新功能】訂單查詢新增「銷售通路」篩選條件，可分別檢視官網、App 與門市訂單。" },
  { id: 2, notifyTime: fmtDateTime(daysAgo(3, 18)), category: "1", content: "【系統維護】本週六 02:00–04:00 進行資料庫升級，期間暫停報表下載功能。" },
  { id: 3, notifyTime: fmtDateTime(daysAgo(8, 10)), category: "2", content: "【提醒】年末檔期退貨量較高，請於 3 個工作天內處理「退貨處理中」的訂單。" },
  { id: 4, notifyTime: fmtDateTime(daysAgo(15, 14)), category: "2", content: "【對帳】對帳明細新增 CSV 匯出，欄位與會計系統格式一致。" },
  { id: 5, notifyTime: fmtDateTime(daysAgo(22, 2)), category: "1", content: "【維護完成】付款服務供應商例行維護已完成，交易恢復正常。" },
  { id: 6, notifyTime: fmtDateTime(daysAgo(30, 11)), category: "2", content: "【安全】請定期更換登入密碼，並為每位人員建立獨立帳號。" },
  { id: 7, notifyTime: fmtDateTime(daysAgo(45, 16)), category: "1", content: "【系統維護】後台介面改版，舊版書籤請改用新網址。" },
];

const seedMerchant = () => ({
  basicInfo: {
    memberId: MEMBER_IDS[0],
    merchantName: "示範生活選物有限公司",
    marketingName: "ShopPilot 示範選物店",
    merchantEnglishName: "ShopPilot Demo Goods Co., Ltd.",
    taxIdNumber: TAX_ID,
    companyPhoneNumber: "02-0000-1234",
    customerServieEmailAddress: "service@shoppilot.example",
    emailAddressForReceipt: "billing@shoppilot.example",
    companyRegisterAddress: "901 晴川市中山區示範路 100 號 5 樓",
    companyBusinessAddress: "902 晴川市河濱區河濱街 8 號",
    公司類型: "有限公司",
    industryTypeName: "網路商店",
    webAddress: "https://shoppilot.example",
    businessType: "01",
    industryTypeDetailsName: "生活選物",
    businessSubType: "0101",
    businessSubTypeName: "廚房餐具",
  },
  personInChargeInfo: {
    name: "林示範",
    idNumber: "EMP-0001",
    telphoneNumber: "0900-000-001",
    businessEmail: "owner@shoppilot.example",
    dateOfBirth: "2021/03/01",
    residenceAddress: "901 晴川市中山區示範路 100 號 5 樓",
  },
  accountInfo: {
    bankCode: "901",
    bankName: "示範商業銀行",
    bankBranchCode: "9010002",
    bankBranchName: "河濱分行",
    transferAccountName: "示範生活選物有限公司",
    transferAccountNo: "0000-1234-5678",
    taxIdNumber: TAX_ID,
  },
});

export const createSeed = (): Db => ({
  version: 1,
  password: DEMO_PASSWORD,
  passwordChangedAt: fmtDate(daysAgo(30)),
  merchant: seedMerchant(),
  orders: seedOrders(),
  users: seedUsers(),
  roles: seedRoles(),
  loginRecords: seedLoginRecords(),
  notifications: seedNotifications(),
});
// #endregion

// #region 存取
const load = (): Db => {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Db;
      if (parsed.version === 1) return parsed;
    }
  } catch {
    /* sessionStorage 不可用時退回記憶體 */
  }
  return createSeed();
};

export let db: Db = load();

export const persistDb = () => {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    /* ignore */
  }
};

/** 重置 Demo 資料（作品集說明頁使用） */
export const resetDb = () => {
  db = createSeed();
  persistDb();
};

export interface Session {
  memberId: string;
  userId: string;
  taxIdNumber: string;
  loginAt: string;
}
export const getSession = (): Session | null => {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
};
export const setSession = (s: Session | null) => {
  try {
    if (s) sessionStorage.setItem(SESSION_KEY, JSON.stringify(s));
    else sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* ignore */
  }
};
// #endregion
