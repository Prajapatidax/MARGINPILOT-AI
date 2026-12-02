"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  LineChart,
  Boxes,
  Truck,
  DollarSign,
  AlertTriangle,
  Bot,
  Sliders,
  FileText,
  Database,
  Cpu,
  Settings,
  HelpCircle,
  ShieldCheck,
  Activity,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  adminOnly?: boolean;
}

const mainNavItems: NavItem[] = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Sales Intelligence", href: "/sales", icon: TrendingUp },
  { name: "Customer Intelligence", href: "/customers", icon: Users },
  { name: "Demand Forecasting", href: "/forecasting", icon: LineChart },
  { name: "Inventory Intelligence", href: "/inventory", icon: Boxes },
  { name: "Supplier Intelligence", href: "/suppliers", icon: Truck },
  { name: "Financial Intelligence", href: "/financial", icon: DollarSign },
  { name: "Anomaly Detection", href: "/anomalies", icon: AlertTriangle },
  { name: "AI Copilot", href: "/copilot", icon: Bot },
  { name: "What-If Simulator", href: "/simulator", icon: Sliders },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Data Management", href: "/data-management", icon: Database },
  { name: "ML Model Center", href: "/model-center", icon: Cpu },
];

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <aside className="w-64 bg-white border-r border-[#E2E8F0] flex flex-col h-screen select-none">
      {/* Brand Logo */}
      <Link href="/dashboard" className="h-16 flex items-center px-5 border-b border-[#E2E8F0] gap-2 hover:opacity-90 transition-opacity">
        <img
          src="/logo.png"
          alt="MarginPilot AI"
          className="h-8 sm:h-9 w-auto max-w-[195px] object-contain"
        />
      </Link>

      {/* Main Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {mainNavItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#F18F2C]/10 text-[#D17012] font-semibold"
                  : "text-[#475569] hover:bg-[#FCFCFE] hover:text-[#0F1833]"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-[#D17012]" : "text-[#64748B]"}`} />
              <span>{item.name}</span>
            </Link>
          );
        })}

        {/* Superadmin Link */}
        {user?.is_superadmin && (
          <Link
            href="/admin"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              pathname === "/admin"
                ? "bg-[#191D38]/10 text-[#191D38] font-semibold"
                : "text-[#191D38] hover:bg-[#FCFCFE]"
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-[#D17012]" />
            <span>Admin Console</span>
          </Link>
        )}
      </nav>

      {/* Footer Nav */}
      <div className="p-3 border-t border-[#E2E8F0] space-y-1">
        <Link
          href="/settings"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
            pathname === "/settings"
              ? "bg-[#F18F2C]/10 text-[#D17012] font-semibold"
              : "text-[#475569] hover:bg-[#FCFCFE] hover:text-[#0F1833]"
          }`}
        >
          <Settings className={`w-4 h-4 ${pathname === "/settings" ? "text-[#D17012]" : "text-[#64748B]"}`} />
          <span>Settings</span>
        </Link>
        <Link
          href="/status"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-[#475569] hover:bg-[#FCFCFE] hover:text-[#0F1833] transition-colors"
        >
          <Activity className="w-4 h-4 text-[#008C45]" />
          <span>System Status</span>
        </Link>
      </div>
    </aside>
  );
};
