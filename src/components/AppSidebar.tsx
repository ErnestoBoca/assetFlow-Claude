import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  LayoutDashboard,
  ArrowLeftRight,
  CreditCard,
  Smartphone,
  Package,
  MapPin,
  Phone,
  User,
  Settings,
  TrendingUp,
  LogOut,
  Menu,
} from "lucide-react";
import ubaLogo from "@/assets/uba-logo.svg";

type NavItem = {
  to: "/dashboard" | "/assetflow";
  label: string;
  icon: typeof LayoutDashboard;
  disabled?: boolean;
};

const navItems: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/assetflow", label: "SME AssetFlow", icon: TrendingUp },
  { to: "/dashboard", label: "Transfer", icon: ArrowLeftRight, disabled: true },
  { to: "/dashboard", label: "Pay", icon: CreditCard, disabled: true },
  { to: "/dashboard", label: "Top Up", icon: Smartphone, disabled: true },
  { to: "/dashboard", label: "Products & Services", icon: Package, disabled: true },
  { to: "/dashboard", label: "Locate Us", icon: MapPin, disabled: true },
  { to: "/dashboard", label: "Contact Us", icon: Phone, disabled: true },
  { to: "/dashboard", label: "My Profile", icon: User, disabled: true },
  { to: "/dashboard", label: "Settings", icon: Settings, disabled: true },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`hidden lg:flex shrink-0 flex-col bg-white border-r border-slate-200 h-screen sticky top-0 transition-[width] duration-200 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div
        className={`px-4 py-4 flex items-center border-b border-slate-100 ${
          collapsed ? "justify-center" : "justify-between gap-2"
        }`}
      >
        {!collapsed && <img src={ubaLogo} alt="UBA" className="h-7 w-auto" />}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="h-9 w-9 rounded-md hover:bg-slate-100 flex items-center justify-center text-slate-600"
          aria-label="Toggle sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <div
        className={`px-4 py-4 flex items-center gap-3 border-b border-slate-100 ${
          collapsed ? "justify-center" : ""
        }`}
      >
        <div className="h-10 w-10 rounded-full bg-[#C8102E] text-white flex items-center justify-center font-semibold text-sm shrink-0">
          EO
        </div>
        {!collapsed && (
          <div className="leading-tight min-w-0">
            <p className="text-[13px] text-slate-500">Welcome</p>
            <p className="text-[15px] font-semibold text-slate-900 truncate">Ernesto</p>
          </div>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const active = !item.disabled && pathname === item.to;
          return (
            <Link
              key={`${item.label}-${idx}`}
              to={item.to}
              title={collapsed ? item.label : undefined}
              className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                collapsed ? "justify-center" : ""
              } ${active ? "text-[#C8102E] font-semibold bg-red-50/60" : "text-slate-700 hover:bg-slate-50"}`}
            >
              <span
                className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 ${
                  active ? "bg-[#C8102E] text-white" : "text-slate-500"
                }`}
              >
                <Icon className="h-4 w-4" />
              </span>
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <Link
        to="/"
        title={collapsed ? "Log Out" : undefined}
        className={`flex items-center gap-3 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 border-t border-slate-100 ${
          collapsed ? "justify-center" : ""
        }`}
      >
        <LogOut className="h-4 w-4" />
        {!collapsed && "Log Out"}
      </Link>
    </aside>
  );
}

export function MobileTopBar() {
  return (
    <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
      <img src={ubaLogo} alt="UBA" className="h-7 w-auto" />
      <div className="h-9 w-9 rounded-full bg-[#C8102E] text-white flex items-center justify-center text-xs font-semibold">
        EO
      </div>
    </div>
  );
}

export function MobileBottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const items = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/assetflow", label: "AssetFlow", icon: TrendingUp },
  ] as const;
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 grid grid-cols-2 z-10">
      {items.map((it) => {
        const Icon = it.icon;
        const active = pathname === it.to;
        return (
          <Link
            key={it.to}
            to={it.to}
            className={`flex flex-col items-center py-2 text-[11px] ${
              active ? "text-[#C8102E] font-semibold" : "text-slate-500"
            }`}
          >
            <Icon className="h-5 w-5 mb-0.5" />
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
