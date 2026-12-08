/* eslint-disable @typescript-eslint/no-explicit-any */
/**
 * 模擬後端路由表
 * 回應格式與原後端一致：{ status, msg, data }，status 0 = 成功
 * 注意：具體路徑需排在 `/:param` 之前註冊
 */
import { addDays, format, isAfter, isBefore, nextMonday, startOfDay } from "date-fns";
import {
  BANKS,
  BRANCHES,
  CATEGORIES,
  CHANNELS,
  CITIES,
  DEMO_OP_PASSWORD,
  MENU,
  MEMBER_IDS,
  Order,
  ORDER_STATUS,
  PAYMENT_TYPES,
  PERMISSION_IDS,
  RETURN_STATUS,
  SUB_CATEGORIES,
  TAX_ID,
  TOWNS,
  db,
  getSession,
  returnStatusName,
  setSession,
  statusName,
} from "./db";
import { on } from "./router";
import {
  FileResult,
  UnauthorizedError,
  WarningError,
  fail,
  fmtDate,
  fmtDateTime,
  ok,
  parseDate,
  toCsv,
  toPage,
} from "./utils";

// #region helpers
const requireLogin = () => {
  const s = getSession();
  if (!s) throw new UnauthorizedError("登入逾時，請重新登入");
  return s;
};
const money = (n: number) => n.toLocaleString("en-US");
const paymentName = (code: string) =>
  PAYMENT_TYPES.find((p) => p.paymentType === String(code))?.paymentTypeName || "";
const channelName = (code: string) => CHANNELS.find((c) => c.value === code)?.label || "";
const findOrder = (orderNo: string) => {
  const o = db.orders.find((x) => x.orderNo === orderNo);
  if (!o) throw new WarningError(`查無訂單 ${orderNo}`);
  return o;
};
const inRange = (value: string, start?: string, end?: string) => {
  const d = parseDate(value);
  const s = parseDate(start);
  const e = parseDate(end);
  if (!d) return false;
  if (s && isBefore(d, s)) return false;
  if (e && isAfter(d, e)) return false;
  return true;
};
const roleName = (roleId: string) => db.roles.find((r) => r.roleId === roleId)?.role || "";

/** 依權限 id 產生權限樹（NodeModel 格式） */
const permissionTree = (selected: string[], disabled = false) =>
  MENU.filter((g) => !g.portfolio).flatMap((g, gi) => {
    const children = g.children.map((c, ci) => ({
      id: c.id,
      parent: g.id,
      text: c.name,
      droppable: false,
      data: {
        functionName: c.name,
        functionPath: c.path,
        iconName: "",
        menuOrder: String(ci + 1),
        isDeleted: false,
        isSelected: selected.includes(c.id),
        isDisabled: disabled,
        email: "",
        mobilePhoneNo: "",
      },
    }));
    return [
      {
        id: g.id,
        parent: "root",
        text: g.name,
        droppable: true,
        data: {
          functionName: g.name,
          functionPath: "",
          iconName: g.icon,
          menuOrder: String(gi + 1),
          isDeleted: false,
          isSelected: children.some((c) => c.data.isSelected),
          isDisabled: disabled,
          email: "",
          mobilePhoneNo: "",
        },
      },
      ...children,
    ];
  });
const selectedFromTree = (tree: any[]) =>
  (tree || [])
    .filter((n) => !n.droppable && n.data?.isSelected)
    .map((n) => String(n.id))
    .filter((id) => PERMISSION_IDS.includes(id));

const currentUser = () => {
  const s = requireLogin();
  return db.users.find((u) => u.memberId === s.memberId && u.userId === s.userId);
};
// #endregion

// #region 驗證碼（canvas 產生 PNG，答案掛在 window.__demoCaptcha 方便自動化測試）
const captchas = new Map<string, string>();
const drawCaptcha = (text: string) => {
  const canvas = document.createElement("canvas");
  canvas.width = 120;
  canvas.height = 40;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";
  ctx.fillStyle = "#f1f5f4";
  ctx.fillRect(0, 0, 120, 40);
  for (let i = 0; i < 6; i++) {
    ctx.strokeStyle = `rgba(15, 118, 110, ${0.15 + Math.random() * 0.2})`;
    ctx.beginPath();
    ctx.moveTo(Math.random() * 120, Math.random() * 40);
    ctx.lineTo(Math.random() * 120, Math.random() * 40);
    ctx.stroke();
  }
  ctx.font = "bold 24px 'Courier New', monospace";
  ctx.textBaseline = "middle";
  [...text].forEach((ch, i) => {
    ctx.save();
    ctx.translate(16 + i * 25, 21);
    ctx.rotate((Math.random() - 0.5) * 0.5);
    ctx.fillStyle = "#134e4a";
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
  return canvas.toDataURL("image/png").split(",")[1];
};

on("GET", "/Common/Captcha", () => {
  const id = crypto.randomUUID();
  const answer = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  captchas.set(id, answer);
  (window as any).__demoCaptcha = answer;
  return ok({ id, imgBuffer: drawCaptcha(answer) });
});
// #endregion

// #region 登入
on("GET", "/GetRememberedUserId/", () => fail("無記住的使用者"));
on("GET", "/GetRememberedUserId/:token", ({ params }) => {
  try {
    const data = JSON.parse(atob(params.token));
    return ok(data);
  } catch {
    return fail("無記住的使用者");
  }
});

on("POST", "/Login", ({ body }) => {
  const { taxIdNumber, memberId, userId, securePwd, answer, id, rememberUserId } = body || {};
  const expected = captchas.get(id);
  captchas.delete(id);
  const record = (status: string) =>
    db.loginRecords.unshift({
      loginTime: fmtDateTime(new Date()),
      device: navigator.userAgent.includes("Mobile") ? "行動裝置瀏覽器" : "桌面瀏覽器",
      ip: "203.0.113.8",
      loginStatus: status,
      memberId,
      userId,
    });
  if (!expected || expected !== String(answer).trim()) {
    record("失敗（驗證碼錯誤）");
    throw new WarningError("驗證碼錯誤，請重新輸入。");
  }
  const user = db.users.find((u) => u.memberId === memberId && u.userId === userId);
  if (taxIdNumber !== TAX_ID || !user || securePwd !== db.password) {
    record("失敗（帳號或密碼錯誤）");
    throw new WarningError("統編、商店代號、使用者代號或密碼錯誤。（Demo 帳號已預填於登入頁）");
  }
  record("成功");
  setSession({ taxIdNumber, memberId, userId, loginAt: fmtDateTime(new Date()) });
  const { basicInfo } = db.merchant;
  return ok({
    isMerchantAdmin: user.roleId !== "3",
    marketingName: basicInfo.marketingName,
    merchantAccount: `${memberId}-${userId}`,
    merchantName: basicInfo.merchantName,
    passwordChanged: true,
    passwordExpireDate: format(addDays(new Date(), 60), "yyyy/MM/dd"),
    passwordExpireIn10Days: false,
    passwordExpired: false,
    passwordExpireDays: 0,
    taxIdNumber,
    userId,
    memberId,
    userInfo: rememberUserId ? btoa(JSON.stringify({ taxIdNumber, memberId, userId })) : null,
  });
});

on("POST", "/Logout", () => {
  setSession(null);
  return ok(null);
});
on("POST", "/Refresh", () => {
  requireLogin();
  return ok({ token: "", refreshToken: "" });
});

on("GET", "/GetUserInfo", () => {
  const s = requireLogin();
  const user = currentUser();
  const { basicInfo } = db.merchant;
  return ok({
    merchantAccount: `${s.memberId}-${s.userId}`,
    merchantName: basicInfo.merchantName,
    marketingName: basicInfo.marketingName,
    passwordChanged: true,
    taxIdNumber: s.taxIdNumber,
    isMerchantAdmin: user?.roleId !== "3",
    userId: s.userId,
    passwordExpireDate: format(addDays(new Date(), 60), "yyyy/MM/dd"),
    passwordexpirein10days: false,
    passwordExpireDays: "0",
    memberId: s.memberId,
    isPowerAdmin: user?.roleId === "1",
    identityName: roleName(user?.roleId || "3"),
  });
});

/** 側邊選單：依登入者權限過濾，作品集說明群組固定顯示 */
on("POST", "/GetMenuTree", () => {
  const user = currentUser();
  const allowed = user?.permissions || [];
  return ok(
    MENU.map((g, gi) => ({
      iconName: g.icon,
      functionPath: "",
      menuOrder: String(gi + 1),
      functionId: g.id,
      functionName: g.name,
      isDeleted: false,
      isSelected: true,
      subFunctionProperty: g.children
        .filter((c) => g.portfolio || allowed.includes(c.id))
        .map((c) => ({ subFunctionName: c.name, subFunctionPath: c.path })),
    })).filter((g) => g.subFunctionProperty.length > 0)
  );
});
// #endregion

// #region 代碼
on("GET", "/Common/GetEnum", ({ query }) => {
  if (query.enumName === "ReturnStatus") return ok(RETURN_STATUS);
  return ok(ORDER_STATUS);
});
const paymentTypesWithAll = () => [{ paymentType: "0", paymentTypeName: "全部" }, ...PAYMENT_TYPES];
on("GET", "/Common/GetPaymentTypes", () => ok(paymentTypesWithAll()));
on("GET", "/Common/GetPaymentTypesAll", () => ok(paymentTypesWithAll()));
on("GET", "/Common/GetPaymentTypesByMemberId/:memberId", () => ok(paymentTypesWithAll()));
on("GET", "/GetSalesChannels/:taxId", () =>
  ok([{ id: "All", value: "All", label: "全部" }, ...CHANNELS.map((c) => ({ id: c.value, ...c }))])
);
on("GET", "/Common/GetCity", () => ok(CITIES));
on("POST", "/Common/GetPostCode", ({ body }) =>
  ok((TOWNS[body?.cityCode] || []).map((t) => ({ ...t, cityCode: body?.cityCode })))
);
on("GET", "/Common/GetBanks", () => ok(BANKS));
on("POST", "/Common/GetBranchBanks", ({ body }) =>
  ok(
    (BRANCHES[body?.bankCode] || []).map((b) => ({
      ...b,
      bankCode: body?.bankCode,
      bankName: BANKS.find((x) => x.bankCode === body?.bankCode)?.bankName || "",
    }))
  )
);
on("GET", "/Common/GetMccCode", () => ok(CATEGORIES));
on("POST", "/Common/GetMccSubCode", ({ body }) => ok(SUB_CATEGORIES[body?.code] || []));
on("GET", "/Common/QuerySystemNotification", () => ok(db.notifications));
on("GET", "/GetAllMemberIds/:taxId", () => ok({ taxIdNumber: TAX_ID, memberIds: MEMBER_IDS }));
// #endregion

// #region 商店資料
on("POST", "/QueryMerchantData", () => {
  requireLogin();
  return ok(db.merchant);
});
on("POST", "/UpdateQueryMerchantDataForCompany", ({ body }) => {
  requireLogin();
  const parse = (v: any) => {
    if (typeof v !== "string") return v || {};
    try {
      return JSON.parse(v);
    } catch {
      return {};
    }
  };
  const company = parse(body?.companyInfoResult);
  const owner = parse(body?.companyOwnerInfoResult);
  const bank = parse(body?.bankingInfo);
  const keep = (obj: any) =>
    Object.fromEntries(
      Object.entries(obj).filter(([, v]) => typeof v === "string" || typeof v === "number")
    );
  db.merchant = {
    basicInfo: { ...db.merchant.basicInfo, ...keep(company) },
    personInChargeInfo: { ...db.merchant.personInChargeInfo, ...keep(owner) },
    accountInfo: { ...db.merchant.accountInfo, ...keep(bank) },
  };
  return ok(null, "商店資料已更新。");
});
// #endregion

// #region 訂單
const toListRow = (o: Order) => ({
  id: o.orderNo,
  orderNo: o.orderNo,
  ordersDesc: o.items,
  serviceItem: o.paymentType,
  serviceItemName: paymentName(o.paymentType),
  merchantOrderNo: o.merchantOrderNo,
  amount: money(o.amount),
  orderCreateDate: o.createdAt,
  merchantName: db.merchant.basicInfo.marketingName,
  status: o.status,
  statusName: statusName(o.status),
  refundAmount: money(o.refunded),
  salesChannel: channelName(o.channel),
});

const filterOrders = (b: any) =>
  db.orders.filter((o) => {
    if (b.orderNo && !o.orderNo.includes(String(b.orderNo).trim())) return false;
    if (!b.orderNo && (b.tradingDateStart || b.tradingDateEnd)) {
      if (!inRange(o.createdAt, b.tradingDateStart, b.tradingDateEnd)) return false;
    }
    if ((b.tradeHistoryDateStart || b.tradeHistoryDateEnd) &&
      !inRange(o.updatedAt, b.tradeHistoryDateStart, b.tradeHistoryDateEnd)) return false;
    if (b.merchantOrderNo && !o.merchantOrderNo.includes(String(b.merchantOrderNo).trim())) return false;
    if (b.authCode && !o.trackingNo.includes(String(b.authCode).trim())) return false;
    if (b.serviceItem && b.serviceItem !== "0" && o.paymentType !== String(b.serviceItem)) return false;
    if (b.salesChannel && b.salesChannel !== "All" && o.channel !== b.salesChannel) return false;
    if (b.orderStatus && b.orderStatus !== "0" && o.status !== String(b.orderStatus)) return false;
    return true;
  });

on("POST", "/Transaction/QueryCreditCardTypeOrders", ({ body }) => {
  requireLogin();
  const list = filterOrders(body || {}).map(toListRow);
  if (list.length === 0) return { status: 0, msg: "查無符合條件的訂單。", data: null as any };
  return ok(toPage(list, body?.page, body?.pageSize));
});

on("POST", "/Transaction/QueryDetails", ({ body }) => {
  requireLogin();
  const o = findOrder(body?.orderNo);
  return ok({
    id: o.orderNo,
    orderNo: o.orderNo,
    paymentType: paymentName(o.paymentType),
    createDate: o.createdAt,
    amount: money(o.amount),
    taxIdNumber: TAX_ID,
    merchantOrderNo: o.merchantOrderNo,
    currency: "TWD",
    foreignCardTx: "",
    transactionType: channelName(o.channel),
    ordersDesc: o.items,
    captureDate: o.status === "2" ? "—" : o.createdAt,
    cardNumber: "",
    authCode: o.trackingNo || "—",
    responseCode: "",
    responseCodeDesc: "",
    refundDate: o.returnDate || "—",
    actualRefundDate: "",
    consumerName: o.customerName,
    consumerEmail: o.customerEmail,
    memo1: o.memo || "—",
    memo2: "",
    memberId: o.memberId,
    expiryDate: "",
    payDate: "",
    statusName: statusName(o.status),
    bankOrderNo: "",
    remitBankCode: "",
    clientIP: "",
    orderHistory: o.history,
    shipStatus: o.shipStatus,
    totalRefundAmount: money(o.refunded),
    cloudInvoice: o.invoice || "—",
    marketChannelId: "",
    mid: "",
    tid: "",
  });
});

on("POST", "/Transaction/DownloadOrderList", ({ body }) => {
  requireLogin();
  const rows = filterOrders(body || {});
  return new FileResult(
    `訂單查詢_${format(new Date(), "yyyyMMddHHmm")}.csv`,
    toCsv([
      ["平台訂單編號", "商店訂單編號", "訂購商品", "付款方式", "下單時間", "訂單金額", "累計退款金額", "訂單狀態", "銷售通路"],
      ...rows.map((o) => [o.orderNo, o.merchantOrderNo, o.items, paymentName(o.paymentType), o.createdAt, o.amount, o.refunded, statusName(o.status), channelName(o.channel)]),
    ])
  );
});
// #endregion

// #region 退貨
const returnable = (o: Order) => o.status !== "2";
const filterReturns = (b: any) =>
  db.orders.filter((o) => {
    if (!returnable(o)) return false;
    if (b.orderNo && !o.orderNo.includes(String(b.orderNo).trim())) return false;
    if (!b.orderNo && (b.tradingDateStart || b.tradingDateEnd)) {
      if (!inRange(o.createdAt, b.tradingDateStart, b.tradingDateEnd)) return false;
    }
    if ((b.tradeHistoryDateStart || b.tradeHistoryDateEnd) &&
      !inRange(o.updatedAt, b.tradeHistoryDateStart, b.tradeHistoryDateEnd)) return false;
    if (b.merchantOrderNo && !o.merchantOrderNo.includes(String(b.merchantOrderNo).trim())) return false;
    if (b.authCode && !o.trackingNo.includes(String(b.authCode).trim())) return false;
    if (b.status && b.status !== "0" && o.returnStatus !== String(b.status)) return false;
    return true;
  });

on("POST", "/Transaction/Query/ReturnList", ({ body }) => {
  requireLogin();
  const list = filterReturns(body || {}).map((o) => ({
    orderNo: o.orderNo,
    customerName: o.customerName,
    tradeTime: o.createdAt,
    amount: money(o.amount),
    returnedAmount: `${money(o.refunded)} / ${money(o.amount - o.refunded)}`,
    merchantOrderNo: o.merchantOrderNo,
    remark: o.returnMemo,
    processStatus: o.returnStatus,
    processStatusName: returnStatusName(o.returnStatus),
    paymentType: o.paymentType,
    paymentTypeName: paymentName(o.paymentType),
  }));
  if (list.length === 0) return { status: 1, msg: "查無符合條件的訂單。", data: null as any };
  return ok(toPage(list, body?.page, body?.pageSize));
});

on("POST", "/Transaction/QueryReturnCancelDtl", ({ body }) => {
  requireLogin();
  const o = findOrder(body?.orderNo);
  return ok({
    amount: money(o.amount),
    clientIP: "203.0.113.24",
    cloudInvoice: o.invoice,
    consumerEmail: o.customerEmail,
    consumerName: o.customerName,
    consumerPhone: o.customerPhone,
    createDate: o.createdAt,
    description: o.items,
    memo1: o.memo,
    memo2: "",
    merchantOrderNo: o.merchantOrderNo,
    orderNo: o.orderNo,
    refundDate: o.returnDate,
    returnAmount: money(o.refunded),
    returnMemo: o.returnMemo,
    serviceItem: Number(o.paymentType),
    serviceItemName: paymentName(o.paymentType),
    returnedAmount: "",
    returnDescription: "",
    totalReturnAmount: money(o.refunded),
    orderStatusName: statusName(o.status),
  });
});

on("POST", "/Transaction/BatchReturnSubmission", ({ body }) => {
  requireLogin();
  if (String(body?.transPwd || "") !== DEMO_OP_PASSWORD) {
    throw new WarningError(`操作密碼錯誤。（Demo 操作密碼為 ${DEMO_OP_PASSWORD}）`);
  }
  const list: any[] = body?.orderList || [];
  if (list.length === 0) throw new WarningError("請選擇要退貨的訂單。");
  const results = list.map((item) => {
    const o = findOrder(item.orderNo);
    const amt = Number(String(item.refundAmt ?? "").replace(/,/g, "")) || o.amount - o.refunded;
    if (o.returnStatus === "3") {
      return { orderNo: o.orderNo, returnMessage: "退貨處理中，請勿重複申請", responseCode: "R1", responseStatus: "F" };
    }
    if (amt <= 0 || o.refunded + amt > o.amount) {
      return { orderNo: o.orderNo, returnMessage: "退貨金額超過可退金額", responseCode: "R2", responseStatus: "F" };
    }
    o.refunded += amt;
    o.status = o.refunded >= o.amount ? "4" : "6";
    o.returnStatus = "4";
    o.returnDate = fmtDateTime(new Date());
    o.returnMemo = item.returnDescription || "商家後台退貨";
    o.updatedAt = o.returnDate;
    o.history.push({
      transactionId: `EV${format(new Date(), "yyMMddHHmmss")}`,
      type: 2,
      typeName: "退貨",
      responseStatus: "S",
      responseCode: "00",
      responseCodeDescription: "",
      refundAmount: amt,
      createAt: o.returnDate,
      actionSuccess: true,
    });
    return { orderNo: o.orderNo, returnMessage: "退貨完成", responseCode: "00", responseStatus: "S" };
  });
  const failed = results.filter((r) => r.responseStatus !== "S");
  if (failed.length === results.length) {
    return { status: 1, msg: failed.map((f) => `${f.orderNo}：${f.returnMessage}`).join("；"), data: { resultList: failed, warningMessage: "" } };
  }
  return ok(
    { resultList: results, warningMessage: failed.length ? `部分訂單退貨失敗：<br>${failed.map((f) => `${f.orderNo} ${f.returnMessage}`).join("、")}<br>其餘訂單已完成退貨。` : "" },
    `已完成 ${results.length - failed.length} 筆退貨。`
  );
});

on("POST", "/Transaction/DownloadReturnList", ({ body }) => {
  requireLogin();
  const rows = filterReturns(body || {});
  return new FileResult(
    `退貨申請_${format(new Date(), "yyyyMMddHHmm")}.csv`,
    toCsv([
      ["平台訂單編號", "商店訂單編號", "顧客姓名", "下單時間", "原訂單金額", "已退金額", "處理狀態"],
      ...rows.map((o) => [o.orderNo, o.merchantOrderNo, o.customerName, o.createdAt, o.amount, o.refunded, returnStatusName(o.returnStatus)]),
    ])
  );
});
// #endregion

// #region 對帳（每週一入帳，結算前一週已付款訂單）
const FEE_RATE: Record<string, number> = { "1": 0.025, "2": 0.02, "3": 0.01, "4": 0.03 };
const settleDate = (o: Order) => fmtDate(nextMonday(startOfDay(parseDate(o.createdAt) as Date)));
const settledOrders = () => db.orders.filter((o) => o.status !== "2");

const buildStatements = (b: any) => {
  const groups = new Map<string, Order[]>();
  settledOrders().forEach((o) => {
    if (b.serviceItem && b.serviceItem !== "0" && o.paymentType !== String(b.serviceItem)) return;
    const key = `${settleDate(o)}|${o.paymentType}`;
    groups.set(key, [...(groups.get(key) || []), o]);
  });
  return [...groups.entries()]
    .map(([key, list]) => {
      const [date, pt] = key.split("|");
      const tx = list.reduce((s, o) => s + o.amount, 0);
      const refund = list.reduce((s, o) => s + o.refunded, 0);
      const fee = Math.round(tx * (FEE_RATE[pt] || 0.02));
      const processing = 15;
      return {
        date,
        pt,
        row: {
          expectedAppropriateDate: date,
          taxIdNumber: TAX_ID,
          merchantAccount: MEMBER_IDS[0],
          merchantName: db.merchant.basicInfo.marketingName,
          serviceItem: pt,
          serviceItemName: paymentName(pt),
          txAmt: money(tx),
          txAmtCount: String(list.length),
          refundTxAmt: money(refund),
          refundTxAmtCount: String(list.filter((o) => o.refunded > 0).length),
          transFee: money(fee),
          processingFee: money(processing),
          shouldCostShouldPay: "0",
          actualPay: money(tx - refund - fee - processing),
        },
      };
    })
    .filter(({ date }) => inRange(`${date} 12:00`, b.expectedAppropriateDateStart, b.expectedAppropriateDateEnd))
    .sort((a, c) => (a.date < c.date ? 1 : a.date > c.date ? -1 : Number(a.pt) - Number(c.pt)))
    .map((x, i) => ({ id: i + 1, ...x.row }));
};

on("POST", "/Transaction/SettlementBillsInquiry", ({ body }) => {
  requireLogin();
  const list = buildStatements(body || {});
  if (list.length === 0) return { status: 1, msg: "查無符合條件的對帳資料。", data: null as any };
  return ok(toPage(list, body?.page, body?.pageSize));
});

const statementDetails = (b: any) =>
  settledOrders()
    .filter((o) => settleDate(o) === String(b.expectedAppropriateDate).slice(0, 10).replace(/-/g, "/"))
    .filter((o) => !b.serviceItem || b.serviceItem === "0" || o.paymentType === String(b.serviceItem))
    .map((o, i) => {
      const fee = Math.round(o.amount * (FEE_RATE[o.paymentType] || 0.02));
      return {
        id: i + 1,
        expectedAppropriateDate: settleDate(o),
        orderNo: o.orderNo,
        orderSubNo: o.merchantOrderNo,
        merchantAccount: o.memberId,
        merchantName: db.merchant.basicInfo.marketingName,
        serviceItem: o.paymentType,
        serviceItemName: paymentName(o.paymentType),
        refundTxAmt: money(o.refunded),
        txAmt: money(o.amount),
        accountingDate: o.createdAt.slice(0, 10),
        transFee: money(fee),
        actualPay: money(o.amount - o.refunded - fee),
      };
    });

on("POST", "/Transaction/SettlementBillsInquiryDtls", ({ body }) => {
  requireLogin();
  return ok({ status: 0, msg: "", data: { detailList: toPage(statementDetails(body || {}), body?.page, body?.pageSize) } });
});
on("POST", "/Transaction/SettlementBillsInquiryDtlReport", ({ body }) => {
  requireLogin();
  const rows = statementDetails(body || {});
  return new FileResult(
    `對帳明細_${String(body?.expectedAppropriateDate || "").slice(0, 10).replace(/\//g, "")}.csv`,
    toCsv([
      ["預計入帳日", "平台訂單編號", "商店訂單編號", "付款方式", "結算日", "訂單金額", "退款金額", "服務費", "結算金額"],
      ...rows.map((r) => [r.expectedAppropriateDate, r.orderNo, r.orderSubNo, r.serviceItemName, r.accountingDate, r.txAmt, r.refundTxAmt, r.transFee, r.actualPay]),
    ])
  );
});
// #endregion

// #region 設定
on("POST", "/ChangePassword", ({ body }) => {
  requireLogin();
  if (body?.oldPassword !== db.password) throw new WarningError("原密碼錯誤。");
  if (!body?.newPassword || body.newPassword === db.password) throw new WarningError("新密碼不可與原密碼相同。");
  db.password = body.newPassword;
  db.passwordChangedAt = fmtDate(new Date());
  return ok({ passwordChanged: "Y", forceLogout: "N" }, "密碼已變更，下次登入請使用新密碼。");
});

on("POST", "/SystemLoginRecord", ({ body }) => {
  const s = requireLogin();
  const list = db.loginRecords.filter(
    (r) => r.memberId === s.memberId &&
      inRange(r.loginTime, body?.startDate ? `${body.startDate} 00:00` : "", body?.endDate ? `${body.endDate} 23:59:59` : "")
  );
  return ok(toPage(list, body?.page, body?.pageSize));
});
// #endregion

// #region 人員權限設定
const userRow = (u: (typeof db.users)[number]) => {
  const me = currentUser();
  const isPower = me?.roleId === "1";
  const isSelf = me?.userId === u.userId && me?.memberId === u.memberId;
  return {
    id: `${u.memberId}-${u.userId}`,
    memberId: u.memberId,
    userId: u.userId,
    authRole: roleName(u.roleId),
    authStatus: "啟用",
    taxIdNumber: TAX_ID,
    email: u.email,
    updateDate: u.updateDate,
    menuSettingOn: isPower && !isSelf,
    deleteUserOn: isPower && !isSelf,
    setIsPowerAdminOn: isPower && !isSelf && u.roleId !== "1",
    setGeneralUserOn: isPower && !isSelf && u.roleId === "1",
  };
};
const findUser = (memberId: string, userId: string) => {
  const u = db.users.find((x) => x.memberId === memberId && x.userId === userId);
  if (!u) throw new WarningError("查無此使用者。");
  return u;
};

on("GET", "/QueryUserAuthList/:taxId", () => {
  requireLogin();
  return ok(db.users.map(userRow));
});
on("POST", "/GetUserSetting", ({ body }) => {
  requireLogin();
  const u = findUser(body?.memberId, body?.userId);
  return ok({
    userParam: { taxIdNumber: TAX_ID, memberId: u.memberId, userId: u.userId, email: u.email, mobilePhoneNo: u.mobilePhoneNo },
    userTreeDataMenu: permissionTree(u.permissions),
  });
});
on("POST", "/SetUserRole", ({ body }) => {
  requireLogin();
  const u = findUser(body?.memberId, body?.userId);
  u.roleId = String(body?.roleId);
  u.permissions = [...(db.roles.find((r) => r.roleId === u.roleId)?.permissions || u.permissions)];
  u.updateDate = fmtDate(new Date());
  return ok(null, `已將 ${u.userId} 設為${roleName(u.roleId)}。`);
});
on("POST", "/DeleteUser", ({ body }) => {
  requireLogin();
  const u = findUser(body?.memberId, body?.userId);
  db.users = db.users.filter((x) => x !== u);
  return ok(null, `已刪除使用者 ${u.userId}。`);
});
on("POST", "/CheckDuplicateUserId", ({ body }) => {
  requireLogin();
  return ok({ exists: db.users.some((u) => u.memberId === body?.memberId && u.userId === String(body?.userId).trim()) });
});
on("POST", "/SaveUserSetting", ({ body }) => {
  requireLogin();
  const p = body?.userParam || {};
  const u = findUser(p.memberId, p.userId);
  u.email = p.email || u.email;
  u.mobilePhoneNo = p.mobilePhoneNo || u.mobilePhoneNo;
  u.permissions = selectedFromTree(body?.userTreeDataMenu);
  u.updateDate = fmtDate(new Date());
  return ok(null, "已存檔。");
});
on("POST", "/AddUser", ({ body }) => {
  requireLogin();
  const userId = String(body?.userId || "").trim();
  if (!userId) throw new WarningError("請輸入使用者代號。");
  if (db.users.some((u) => u.memberId === body?.memberId && u.userId === userId)) {
    throw new WarningError("使用者代號已存在。");
  }
  const role = db.roles.find((r) => r.roleId === "3");
  db.users.push({
    memberId: body?.memberId || MEMBER_IDS[0],
    userId,
    email: body?.email || "",
    mobilePhoneNo: body?.mobilePhoneNo || "",
    roleId: "3",
    updateDate: fmtDate(new Date()),
    permissions: [...(role?.permissions || [])],
  });
  return ok({ email: body?.email || "" }, "已新增使用者。（Demo 版略過 Email 驗證，預設權限為「使用者」）");
});
// #endregion

// #region 預設選單權限
on("GET", "/QueryPermissions/:taxId", () => {
  requireLogin();
  return ok(db.roles.map((r, i) => ({ id: r.roleId, itemNumber: String(i + 1), roleId: r.roleId, role: r.role })));
});
on("GET", "/GetMenuByRoleId/:roleId", ({ params }) => {
  requireLogin();
  const r = db.roles.find((x) => x.roleId === params.roleId);
  if (!r) throw new WarningError("查無此角色。");
  return ok({ taxIdNumber: TAX_ID, roleId: r.roleId, role: r.role, menuData: permissionTree(r.permissions, r.roleId === "1") });
});
on("POST", "/SavePermissionSetting", ({ body }) => {
  requireLogin();
  const r = db.roles.find((x) => x.roleId === String(body?.roleId));
  if (!r) throw new WarningError("查無此角色。");
  if (r.roleId === "1") throw new WarningError("最高管理員固定擁有全部權限。");
  r.permissions = selectedFromTree(body?.menuData);
  return ok(null, "已存檔。");
});
// #endregion

// #region 儀表板（作品集新增頁面使用）
on("GET", "/Dashboard/Summary", () => {
  requireLogin();
  const paid = db.orders.filter((o) => o.status !== "2");
  const today = startOfDay(new Date());
  const days = Array.from({ length: 14 }, (_, i) => addDays(today, i - 13));
  const trend = days.map((d) => {
    const key = fmtDate(d);
    const list = paid.filter((o) => o.createdAt.startsWith(key));
    return {
      date: format(d, "MM/dd"),
      revenue: list.reduce((s, o) => s + o.amount - o.refunded, 0),
      orders: list.length,
    };
  });
  const last30 = paid.filter((o) => inRange(o.createdAt, fmtDateTime(addDays(today, -29))));
  const byPayment = PAYMENT_TYPES.map((p) => ({
    name: p.paymentTypeName,
    value: last30.filter((o) => o.paymentType === p.paymentType).length,
  }));
  return ok({
    revenue30: last30.reduce((s, o) => s + o.amount - o.refunded, 0),
    orders30: last30.length,
    avgOrder: last30.length ? Math.round(last30.reduce((s, o) => s + o.amount, 0) / last30.length) : 0,
    pendingReturns: db.orders.filter((o) => o.returnStatus === "3").length,
    toShip: db.orders.filter((o) => o.shipStatus === "待出貨").length,
    trend,
    byPayment,
    latestOrders: db.orders.slice(0, 6).map(toListRow),
    notifications: db.notifications.slice(0, 4),
  });
});
// #endregion
