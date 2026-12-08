import { Link } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import TitleIcon from "components/TitleIcon";
import { useGetDashboardSummaryQuery } from "features/api/dashboardApi";
import { EnumRouter } from "App/consts";
import { APP_PATH } from "config";

const money = (n: number) => `NT$ ${n.toLocaleString("en-US")}`;
const pillClass = (status: string) => {
  if (status === "1") return "is-ok";
  if (status === "2") return "is-bad";
  return "is-warn";
};

/** 營運儀表板（作品集新增頁面） */
const Home = (): JSX.Element => {
  const { data } = useGetDashboardSummaryQuery(undefined, {
    refetchOnMountOrArgChange: true,
  });
  const s = data?.data;

  return (
    <>
      <TitleIcon icon={<i className="icon-home" />} title="營運儀表板" subTitle="近 30 天" />
      <div className="sp-grid sp-grid-4">
        <div className="sp-card stat-card">
          <span className="stat-label"><i className="icon-subsidy" />淨營收</span>
          <span className="stat-value">{s ? money(s.revenue30) : "—"}</span>
          <span className="stat-note">已扣除退款</span>
        </div>
        <div className="sp-card stat-card">
          <span className="stat-label"><i className="icon-bill" />訂單數</span>
          <span className="stat-value">{s ? s.orders30.toLocaleString() : "—"}</span>
          <span className="stat-note">不含付款失敗</span>
        </div>
        <div className="sp-card stat-card">
          <span className="stat-label"><i className="icon-honor" />平均客單價</span>
          <span className="stat-value">{s ? money(s.avgOrder) : "—"}</span>
          <span className="stat-note">訂單金額 ÷ 訂單數</span>
        </div>
        <div className="sp-card stat-card is-alert">
          <span className="stat-label"><i className="icon-ico-shortage" />待處理退貨</span>
          <span className="stat-value">{s ? s.pendingReturns : "—"}</span>
          <span className="stat-note">
            <Link to={APP_PATH + EnumRouter.退貨申請}>前往退貨申請 →</Link>
          </span>
        </div>
      </div>

      <div className="sp-grid sp-grid-2-1">
        <div className="sp-card">
          <div className="sp-card-title">近 14 天營收</div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={s?.trend || []} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#eef2f6" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: "#64748b" }} tickLine={false} axisLine={false} />
                <YAxis
                  tick={{ fontSize: 12, fill: "#64748b" }}
                  tickLine={false}
                  axisLine={false}
                  width={56}
                  tickFormatter={(v: number) => (v >= 1000 ? `${Number((v / 1000).toFixed(1))}k` : String(v))}
                />
                <Tooltip formatter={(v: number) => [money(v), "營收"]} />
                <Line type="monotone" dataKey="revenue" stroke="#0f766e" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="sp-card">
          <div className="sp-card-title">付款方式分布</div>
          <div className="chart-box">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={s?.byPayment || []} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
                <CartesianGrid stroke="#eef2f6" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 12, fill: "#64748b" }} tickLine={false} axisLine={false} allowDecimals={false} />
                <YAxis type="category" dataKey="name" width={84} tick={{ fontSize: 12, fill: "#334155" }} tickLine={false} axisLine={false} />
                <Tooltip formatter={(v: number) => [`${v} 筆`, "訂單"]} />
                <Bar dataKey="value" fill="#14b8a6" radius={[0, 6, 6, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="sp-grid sp-grid-2">
        <div className="sp-card">
          <div className="sp-card-title">
            最新訂單
            <Link to={APP_PATH + EnumRouter.訂單查詢}>查看全部</Link>
          </div>
          <ul className="sp-list">
            {(s?.latestOrders || []).map((o) => (
              <li key={o.orderNo}>
                <div className="sp-list-main">
                  <div className="t">{o.orderNo}</div>
                  <div className="s">{o.ordersDesc}</div>
                </div>
                <div className="text-right">
                  <div className="t">NT$ {o.amount}</div>
                  <span className={`status-pill ${pillClass(o.status)}`}>{o.statusName}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="sp-card">
          <div className="sp-card-title">
            訊息公告
            <Link to={APP_PATH + EnumRouter.訊息公告}>更多</Link>
          </div>
          <ul className="sp-list">
            {(s?.notifications || []).map((n) => (
              <li key={n.id}>
                <div className="sp-list-main">
                  <div className="s">{n.notifyTime}</div>
                  <div>{n.content}</div>
                </div>
              </li>
            ))}
          </ul>
          {s && s.toShip > 0 && (
            <p className="text-muted small mb-0 mt-2">
              目前有 {s.toShip} 筆訂單待出貨。
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default Home;
