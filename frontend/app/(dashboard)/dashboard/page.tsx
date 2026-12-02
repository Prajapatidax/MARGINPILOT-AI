"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  DollarSign,
  TrendingUp,
  Percent,
  Users,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Sparkles,
  Package,
  Layers,
  UploadCloud,
  Inbox,
  CheckCircle2,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useAuth } from "@/lib/auth-context";
import { apiClient } from "@/lib/api";
import { getCurrencySymbol, formatMoney } from "@/lib/currencies";

interface SummaryData {
  has_data: boolean;
  metrics: {
    total_revenue: number;
    revenue_change_pct: number;
    gross_profit: number;
    gross_profit_change_pct: number;
    gross_margin_pct: number;
    gross_margin_change_pct: number;
    active_customers: number;
    active_customers_change_pct: number;
    total_orders: number;
    average_order_value: number;
  };
  trends: Array<{ period: string; revenue: number; cogs: number; gross_profit: number }>;
  top_products: Array<{ sku: string; name: string; revenue: number; units_sold: number; gross_margin_pct: number }>;
  customer_segments: Array<{ segment: string; count: number; percentage: number; color: string }>;
  inventory_alerts: Array<{ sku: string; name: string; current_stock: number; reorder_point: number; severity: string }>;
  ai_recommendations: Array<{ id: string; title: string; description: string; impact_summary: string; severity: string; category: string }>;
}

export default function DashboardOverview() {
  const { activeOrg } = useAuth();
  const [dateRange, setDateRange] = useState("30d");
  const [data, setData] = useState<SummaryData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      try {
        setLoading(true);
        const res = await apiClient<SummaryData>(`/analytics/summary?date_range=${dateRange}`);
        setData(res);
      } catch (err) {
        console.error("Failed to load analytics summary:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSummary();
  }, [dateRange, activeOrg]);

  const hasData = Boolean(data?.has_data);
  const metrics = data?.metrics || {
    total_revenue: 0,
    revenue_change_pct: 0,
    gross_profit: 0,
    gross_profit_change_pct: 0,
    gross_margin_pct: 0,
    gross_margin_change_pct: 0,
    active_customers: 0,
    active_customers_change_pct: 0,
    total_orders: 0,
    average_order_value: 0,
  };

  const revenueTrendData = data?.trends || [];
  const topProducts = data?.top_products || [];
  const customerSegments = data?.customer_segments || [];
  const inventoryAlerts = data?.inventory_alerts || [];
  const aiRecommendations = data?.ai_recommendations || [];

  const currCode = activeOrg?.currency || "USD";
  const currCountry = activeOrg?.country;
  const currencySymbol = getCurrencySymbol(currCode, currCountry);
  const fmt = (
    val: number,
    options?: { compact?: boolean; minimumFractionDigits?: number; maximumFractionDigits?: number }
  ) => formatMoney(val, currCode, currCountry, options);

  const chartPalette = ["#E17310", "#191D38", "#008C45", "#F18F2C", "#D97706"];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight">Dashboard</h1>
          <p className="text-sm text-[#64748B]">Your business at a glance</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-sm font-medium text-[#0F1833] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F18F2C]"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
      </div>

      {/* Onboarding Notice for fresh organizations with no imported records */}
      {!hasData && !loading && (
        <div className="bg-white border border-[#F18F2C]/30 rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#191D38] text-[#F18F2C] flex items-center justify-center shrink-0 shadow">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#0F1833]">
                Welcome to {activeOrg?.name || "your workspace"}!
              </h3>
              <p className="text-xs text-[#475569] mt-0.5">
                No business data imported yet. Import your real sales, products, or inventory spreadsheets to generate live profit intelligence, forecasting, and AI recommendations.
              </p>
            </div>
          </div>
          <Link
            href="/data-management"
            className="px-4 py-2 bg-[#191D38] hover:bg-[#121528] text-white text-xs font-semibold rounded-lg shadow transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Import Business Data</span>
          </Link>
        </div>
      )}

      {/* KPI Cards Row (Real Data Only) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Revenue */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Total Revenue</span>
            <div className="w-8 h-8 rounded-lg bg-[#F18F2C]/10 text-[#D17012] flex items-center justify-center font-bold text-sm">
              {currencySymbol}
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-[#0F1833]">
              {fmt(metrics.total_revenue, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            {hasData && metrics.revenue_change_pct !== 0 ? (
              <div className="flex items-center gap-1 mt-1 text-xs font-medium text-[#008C45]">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{metrics.revenue_change_pct}% vs last period</span>
              </div>
            ) : (
              <span className="text-[11px] text-[#64748B] mt-1 block">
                {hasData ? "No prior comparison" : "Awaiting data import"}
              </span>
            )}
          </div>
        </div>

        {/* Card 2: Gross Profit */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Gross Profit</span>
            <div className="w-8 h-8 rounded-lg bg-[#008C45]/10 text-[#008C45] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-[#0F1833]">
              {fmt(metrics.gross_profit, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            {hasData && metrics.gross_profit_change_pct !== 0 ? (
              <div className="flex items-center gap-1 mt-1 text-xs font-medium text-[#008C45]">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{metrics.gross_profit_change_pct}% vs last period</span>
              </div>
            ) : (
              <span className="text-[11px] text-[#64748B] mt-1 block">
                {hasData ? "Baseline period" : "Awaiting data import"}
              </span>
            )}
          </div>
        </div>

        {/* Card 3: Gross Margin */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Gross Margin</span>
            <div className="w-8 h-8 rounded-lg bg-[#191D38]/10 text-[#191D38] flex items-center justify-center">
              <Percent className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-[#0F1833]">
              {metrics.gross_margin_pct.toFixed(1)}%
            </div>
            {hasData && metrics.gross_margin_change_pct !== 0 ? (
              <div className="flex items-center gap-1 mt-1 text-xs font-medium text-[#008C45]">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{metrics.gross_margin_change_pct}% vs last period</span>
              </div>
            ) : (
              <span className="text-[11px] text-[#64748B] mt-1 block">
                {hasData ? "Calculated from COGS" : "Awaiting data import"}
              </span>
            )}
          </div>
        </div>

        {/* Card 4: Active Customers */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Active Customers</span>
            <div className="w-8 h-8 rounded-lg bg-[#D97706]/10 text-[#D97706] flex items-center justify-center">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-bold text-[#0F1833]">
              {metrics.active_customers.toLocaleString()}
            </div>
            {hasData && metrics.active_customers_change_pct !== 0 ? (
              <div className="flex items-center gap-1 mt-1 text-xs font-medium text-[#008C45]">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{metrics.active_customers_change_pct}% vs last period</span>
              </div>
            ) : (
              <span className="text-[11px] text-[#64748B] mt-1 block">
                {hasData ? "Registered customer accounts" : "Awaiting data import"}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Middle Grid: Revenue Trend & AI Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend Chart */}
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#0F1833]">Revenue Trend</h2>
              <p className="text-xs text-[#64748B]">Monthly revenue progression compared with previous cycle</p>
            </div>
            {revenueTrendData.length > 0 && (
              <div className="flex items-center gap-4 text-xs font-medium">
                <div className="flex items-center gap-1.5 text-[#E17310]">
                  <span className="w-3 h-0.5 bg-[#E17310] rounded"></span>
                  <span>Revenue</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#008C45]">
                  <span className="w-3 h-0.5 bg-[#008C45] rounded"></span>
                  <span>Gross Profit</span>
                </div>
              </div>
            )}
          </div>

          <div className="h-64 w-full">
            {revenueTrendData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="period" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="#64748B"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => fmt(val, { compact: true })}
                  />
                  <Tooltip
                    formatter={(val: number) => [fmt(val), ""]}
                    contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#E2E8F0", borderRadius: 8, fontSize: 12 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    name="Revenue"
                    stroke="#E17310"
                    strokeWidth={2.5}
                    dot={{ r: 3, fill: "#E17310" }}
                    activeDot={{ r: 6 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="gross_profit"
                    name="Gross Profit"
                    stroke="#008C45"
                    strokeWidth={2}
                    dot={{ r: 2, fill: "#008C45" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0]">
                <Inbox className="w-8 h-8 text-[#64748B] mb-2" />
                <p className="text-xs font-semibold text-[#0F1833]">No sales records found</p>
                <p className="text-[11px] text-[#64748B] max-w-xs mt-0.5">
                  Import sales transactions or invoices in Data Management to visualize your revenue and profitability trends.
                </p>
                <Link
                  href="/data-management"
                  className="mt-3 px-3 py-1.5 bg-[#191D38] hover:bg-[#121528] text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
                >
                  Import Data
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* AI Recommendations Card */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D17012]" />
                <h2 className="text-base font-semibold text-[#0F1833]">AI Recommendations</h2>
              </div>
              <Link href="/simulator" className="text-xs font-medium text-[#D17012] hover:text-[#F18F2C]">
                View All →
              </Link>
            </div>

            {aiRecommendations.length > 0 ? (
              <div className="space-y-3">
                {aiRecommendations.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-3 bg-[#F18F2C]/10 border border-[#F18F2C]/25 rounded-lg flex items-start gap-3"
                  >
                    <div className="w-7 h-7 rounded bg-[#F18F2C]/20 text-[#D17012] flex items-center justify-center shrink-0 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#0F1833]">{rec.title}</p>
                      <p className="text-[11px] text-[#D17012] font-medium">{rec.impact_summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0] p-4">
                <Sparkles className="w-6 h-6 text-[#64748B] mx-auto mb-1.5" />
                <p className="text-xs font-semibold text-[#0F1833]">No recommendations yet</p>
                <p className="text-[11px] text-[#64748B] mt-1">
                  Once business data is uploaded, AI models automatically generate actionable inventory and margin recommendations.
                </p>
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-[#E2E8F0]">
            <Link
              href="/copilot"
              className="w-full py-2 bg-[#191D38] hover:bg-[#121528] text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F18F2C]" />
              <span>Ask AI Copilot</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Top Products, Customer Segments, Inventory Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Top Products */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <h2 className="text-base font-semibold text-[#0F1833] mb-4">Top Products</h2>
          {topProducts.length > 0 ? (
            <div className="space-y-4">
              {topProducts.map((prod, idx) => (
                <div key={prod.sku || idx} className="flex items-center gap-3">
                  <span className="w-5 text-xs font-bold text-[#64748B]">{idx + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-[#0F1833] truncate">{prod.name}</span>
                      <span className="text-[#475569] font-semibold">{fmt(prod.revenue, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</span>
                    </div>
                    <div className="w-full bg-[#E2E8F0] h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-[#F18F2C] h-full rounded-full"
                        style={{ width: `${Math.min(prod.gross_margin_pct, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0] p-4">
              <Package className="w-6 h-6 text-[#64748B] mx-auto mb-1.5" />
              <p className="text-xs font-semibold text-[#0F1833]">No products recorded</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">Catalog rankings will appear here once orders are processed.</p>
            </div>
          )}
        </div>

        {/* Customer Segments */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between">
          <h2 className="text-base font-semibold text-[#0F1833] mb-2">Customer Segments</h2>
          {customerSegments.length > 0 ? (
            <div className="flex items-center justify-between gap-4 my-2">
              <div className="w-32 h-32 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={customerSegments}
                      innerRadius={36}
                      outerRadius={56}
                      paddingAngle={3}
                      dataKey="percentage"
                    >
                      {customerSegments.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={chartPalette[index % chartPalette.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 text-xs">
                {customerSegments.map((s, index) => (
                  <div key={s.segment} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: chartPalette[index % chartPalette.length] }}></span>
                    <span className="text-[#475569]">{s.segment}</span>
                    <span className="font-bold text-[#0F1833] ml-auto">{s.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-10 text-center bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0] p-4 my-auto">
              <Users className="w-6 h-6 text-[#64748B] mx-auto mb-1.5" />
              <p className="text-xs font-semibold text-[#0F1833]">No customer data</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">RFM segmentation will activate when customer data is synced.</p>
            </div>
          )}
          <Link href="/customers" className="text-xs text-[#D17012] font-medium hover:text-[#F18F2C] text-center block mt-2">
            Explore Segments →
          </Link>
        </div>

        {/* Inventory Alerts */}
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-[#0F1833]">Inventory Alerts</h2>
              <Link href="/inventory" className="text-xs font-medium text-[#D17012] hover:text-[#F18F2C]">
                View All →
              </Link>
            </div>

            {inventoryAlerts.length > 0 ? (
              <div className="space-y-3">
                {inventoryAlerts.map((alert) => (
                  <div
                    key={alert.sku}
                    className="p-3 bg-[#DC2626]/10 border border-[#DC2626]/25 rounded-lg flex items-center gap-3"
                  >
                    <AlertTriangle className="w-4 h-4 text-[#DC2626] shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#0F1833]">{alert.name}</p>
                      <p className="text-[11px] text-[#DC2626]">Stock: {alert.current_stock} (Reorder at {alert.reorder_point})</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-10 text-center bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0] p-4">
                <CheckCircle2 className="w-6 h-6 text-[#008C45] mx-auto mb-1.5" />
                <p className="text-xs font-semibold text-[#0F1833]">Stock levels clear</p>
                <p className="text-[11px] text-[#64748B] mt-0.5">No critical stockout or reorder alerts detected.</p>
              </div>
            )}
          </div>
          <Link
            href="/inventory"
            className="w-full mt-4 py-2 border border-[#E2E8F0] hover:bg-[#FCFCFE] text-[#475569] hover:text-[#0F1833] rounded-lg text-xs font-semibold text-center block transition-colors"
          >
            Review Inventory
          </Link>
        </div>
      </div>
    </div>
  );
}
