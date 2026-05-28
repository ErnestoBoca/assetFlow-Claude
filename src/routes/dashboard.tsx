import { createFileRoute } from "@tanstack/react-router";
import { Settings, CreditCard, Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { AppSidebar, MobileTopBar, MobileBottomNav } from "@/components/AppSidebar";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

const cashFlowData = [
  { month: "Jan", inflow: 4.2, outflow: 3.1 },
  { month: "Feb", inflow: 5.1, outflow: 3.8 },
  { month: "Mar", inflow: 4.8, outflow: 3.5 },
  { month: "Apr", inflow: 6.2, outflow: 4.1 },
  { month: "May", inflow: 5.9, outflow: 4.4 },
  { month: "Jun", inflow: 7.3, outflow: 4.9 },
];

const expensesData = [
  { name: "Raw Materials", value: 1850 },
  { name: "Salaries", value: 1420 },
  { name: "Logistics", value: 780 },
  { name: "Utilities", value: 540 },
  { name: "Marketing", value: 320 },
];

const fmt = (n: number) =>
  "₦" + new Intl.NumberFormat("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n);

function DashboardPage() {
  return (
    <div className="min-h-screen flex bg-[#F4F5F7] font-[Inter,system-ui,sans-serif] text-slate-900">
      <AppSidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <MobileTopBar />

        <main className="flex-1 px-4 lg:px-8 py-5 lg:py-6 pb-24 lg:pb-6 max-w-7xl w-full">
          <div className="flex items-end justify-between mb-5">
            <div>
              <p className="text-xs text-slate-500">Welcome back</p>
              <h1 className="text-2xl font-bold leading-tight">Golden Crust Bakery Ltd</h1>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
            </p>
          </div>

          {/* Top stats row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            <StatCard
              label="Total Balance"
              value={fmt(37785680.5)}
              trend="+8.2%"
              trendUp
              icon={<Wallet className="h-4 w-4" />}
            />
            <StatCard
              label="Monthly Inflow"
              value={fmt(7320000)}
              trend="+12.4%"
              trendUp
              icon={<ArrowDownRight className="h-4 w-4 text-emerald-600" />}
            />
            <StatCard
              label="Monthly Outflow"
              value={fmt(4910000)}
              trend="-3.1%"
              icon={<ArrowUpRight className="h-4 w-4 text-rose-600" />}
            />
            <StatCard
              label="Pending Transactions"
              value="14"
              trend="3 awaiting approval"
              icon={<CreditCard className="h-4 w-4" />}
            />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
            <section className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-800">Cash Flow · Last 6 months</h2>
                <span className="text-xs text-slate-400">in millions ₦</span>
              </div>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={cashFlowData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eef0f3" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }}
                      formatter={(v: number) => `₦${v}M`}
                    />
                    <Line type="monotone" dataKey="inflow" stroke="#10b981" strokeWidth={2.5} dot={{ r: 3 }} name="Inflow" />
                    <Line type="monotone" dataKey="outflow" stroke="#C8102E" strokeWidth={2.5} dot={{ r: 3 }} name="Outflow" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="bg-white rounded-2xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-800">Top Expenses</h2>
                <span className="text-xs text-slate-400">'000 ₦</span>
              </div>
              <div className="h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={expensesData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#eef0f3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} interval={0} />
                    <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 12 }} />
                    <Bar dataKey="value" fill="#C8102E" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Accounts + Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <section className="bg-white rounded-2xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-800">Accounts</h2>
                <Settings className="h-4 w-4 text-slate-400" />
              </div>
              <AccountRow name="Current Account" number="1021788805" balance={fmt(28450320.5)} />
              <AccountRow name="Savings Account" number="2034891102" balance={fmt(6230180.0)} />
              <AccountRow name="USD Domiciliary" number="3091224567" balance="$ 8,940.20" />
            </section>

            <section className="bg-white rounded-2xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-sm font-semibold text-slate-800">Cards</h2>
                <Settings className="h-4 w-4 text-slate-400" />
              </div>
              <div className="rounded-xl bg-gradient-to-br from-[#C8102E] to-[#7a0a1f] text-white p-4 mb-2">
                <p className="text-xs text-white/70">UBA Corporate Visa</p>
                <p className="text-base tracking-[0.2em] font-medium mt-3">•••• •••• •••• 4821</p>
                <div className="flex justify-between items-end mt-3">
                  <div>
                    <p className="text-[10px] text-white/60 uppercase">Cardholder</p>
                    <p className="text-xs font-semibold">Ernesto Okafor</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-white/60 uppercase">Limit</p>
                    <p className="text-xs font-semibold">{fmt(5000000)}</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-500">2 active cards · {fmt(1245300)} used this month</p>
            </section>
          </div>
        </main>

        <MobileBottomNav />
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  trend,
  trendUp,
  icon,
}: {
  label: string;
  value: string;
  trend: string;
  trendUp?: boolean;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-[0_1px_3px_rgba(0,0,0,0.04)] p-4">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-slate-500">{label}</span>
        <span className="h-7 w-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-500">
          {icon}
        </span>
      </div>
      <p className="text-lg font-bold text-slate-900 leading-tight">{value}</p>
      <p className={`text-[11px] mt-1 ${trendUp ? "text-emerald-600" : "text-slate-500"}`}>{trend}</p>
    </div>
  );
}

function AccountRow({ name, number, balance }: { name: string; number: string; balance: string }) {
  return (
    <div className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0">
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-red-50 text-[#C8102E] flex items-center justify-center">
          <CreditCard className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">{name}</p>
          <p className="text-xs text-slate-500">{number}</p>
        </div>
      </div>
      <p className="text-sm font-semibold text-[#C8102E]">{balance}</p>
    </div>
  );
}
