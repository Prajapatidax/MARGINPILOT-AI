"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  TrendingUp,
  DollarSign,
  ShoppingCart,
  Percent,
  Calendar,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Filter,
  Inbox,
  PieChart as PieChartIcon,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { apiClient } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { getCurrencySymbol, formatMoney } from "@/lib/currencies";

export default function SalesIntelligencePage() {
  const { activeOrg } = useAuth();
  const [dateRange, setDateRange] = useState("30d");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSales() {
      try {
        setLoading(true);
        const res = await apiClient<any>(`/analytics/sales?date_range=${dateRange}`);
        setData(res);
      } catch (err) {
        console.error("Failed to load sales analytics:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSales();
  }, [dateRange, activeOrg]);

  const totalSales = Number(data?.total_sales || 0);
  const salesGrowth = Number(data?.sales_growth_rate || 0);
  const profitGrowth = Number(data?.profit_growth_rate || 0);
  const aov = Number(data?.average_order_value || 0);
  const totalOrders = Number(data?.total_orders || 0);
  const grossMargin = Number(data?.gross_margin_percentage || 0);
  const grossProfit = Number(data?.gross_profit || 0);

  const displayTrends = data?.sales_trend || [];
  const displayCategories = data?.sales_by_category || [];
  const displayProfitability = data?.profitability_trend || [];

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
      {/* Top Header Matching Mockup */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight">Advanced Analytics</h1>
          <p className="text-sm text-[#64748B]">Sales performance, category revenue, and gross profitability</p>
        </div>

        <div className="flex items-center gap-3">
          <select className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-sm font-semibold text-[#0F1833] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F18F2C]">
            <option>Sales Analytics</option>
            <option>Product Margins</option>
            <option>Customer Retention</option>
          </select>

          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-1.5 bg-white border border-[#E2E8F0] rounded-lg text-sm font-semibold text-[#0F1833] shadow-sm focus:outline-none focus:ring-2 focus:ring-[#F18F2C]"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
      </div>

      {/* Top 4 Metric Cards (Real Values Only) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Total Sales</span>
          <div className="text-2xl font-bold text-[#0F1833] mt-2">
            {fmt(totalSales, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="flex items-center gap-1 mt-1 text-xs font-semibold text-[#008C45]">
            {salesGrowth !== 0 ? (
              <>
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>{salesGrowth}% vs previous period</span>
              </>
            ) : (
              <span className="text-[#64748B] font-normal">
                {totalSales > 0 ? "Initial baseline" : "Awaiting sales import"}
              </span>
            )}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Growth Rate</span>
          <div className="text-2xl font-bold text-[#0F1833] mt-2">
            {profitGrowth !== 0 ? `${profitGrowth}%` : "0.0%"}
          </div>
          <div className="flex items-center gap-1 mt-1 text-xs font-semibold text-[#D17012]">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Net profit growth rate</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Average Order Value (AOV)</span>
          <div className="text-2xl font-bold text-[#0F1833] mt-2">
            {fmt(aov, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <div className="text-xs text-[#64748B] mt-1">Across {totalOrders} total orders</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Gross Margin</span>
          <div className="text-2xl font-bold text-[#0F1833] mt-2">
            {grossMargin.toFixed(1)}%
          </div>
          <div className="text-xs text-[#008C45] font-semibold mt-1">
            Gross Profit: {fmt(grossProfit, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* Main Trend Chart */}
      <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0F1833]">Sales Trend Progression</h2>
            <p className="text-xs text-[#64748B]">Continuous revenue velocity over the selected timeline</p>
          </div>
          {displayTrends.length > 0 && (
            <span className="text-xs font-semibold px-2.5 py-1 bg-[#F18F2C]/10 text-[#D17012] border border-[#F18F2C]/30 rounded-lg">
              Live SQL Analytics
            </span>
          )}
        </div>

        <div className="h-72 w-full">
          {displayTrends.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={displayTrends} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E17310" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#E17310" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="date" stroke="#64748B" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis
                  stroke="#64748B"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(val) => fmt(val, { compact: true })}
                />
                <Tooltip
                  formatter={(val: number) => [fmt(val), "Sales"]}
                  contentStyle={{ backgroundColor: "#FFFFFF", borderColor: "#E2E8F0", borderRadius: 8, fontSize: 12 }}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="#E17310"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#salesGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0]">
              <Inbox className="w-8 h-8 text-[#64748B] mb-2" />
              <p className="text-xs font-semibold text-[#0F1833]">No sales transactions found</p>
              <p className="text-[11px] text-[#64748B] max-w-xs mt-0.5">
                Upload your sales orders in Data Management to view real-time sales trend curves.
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

      {/* Bottom Grid: Sales by Category & Profitability Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Category */}
        <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0F1833]">Sales by Category</h2>
            <span className="text-xs text-[#64748B]">Share of revenue</span>
          </div>

          {displayCategories.length > 0 ? (
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-48 h-48 relative shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={displayCategories}
                      innerRadius={50}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="percentage"
                    >
                      {displayCategories.map((entry: any, index: number) => (
                        <Cell key={`cell-${index}`} fill={chartPalette[index % chartPalette.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="flex-1 w-full space-y-3">
                {displayCategories.map((cat: any, index: number) => {
                  const color = chartPalette[index % chartPalette.length];
                  return (
                    <div key={cat.name} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }}></span>
                          <span className="font-semibold text-[#475569]">{cat.name}</span>
                        </div>
                        <span className="font-bold text-[#0F1833]">{cat.percentage}%</span>
                      </div>
                      <div className="w-full bg-[#E2E8F0] h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${cat.percentage}%`, backgroundColor: color }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="py-12 text-center bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0] p-4">
              <PieChartIcon className="w-6 h-6 text-[#64748B] mx-auto mb-1.5" />
              <p className="text-xs font-semibold text-[#0F1833]">No category breakdown available</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">Assign categories to products to view share of revenue.</p>
            </div>
          )}
        </div>

        {/* Profitability Trend (Bar Chart: Revenue vs COGS vs Profit) */}
        <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0F1833]">Profitability Trend</h2>
            <span className="text-xs text-[#64748B]">Revenue vs COGS vs Profit</span>
          </div>

          <div className="h-60 w-full">
            {displayProfitability.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={displayProfitability} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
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
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Bar dataKey="revenue" name="Revenue" fill="#191D38" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="cogs" name="COGS" fill="#F18F2C" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="gross_profit" name="Profit" fill="#008C45" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0]">
                <TrendingUp className="w-8 h-8 text-[#64748B] mb-2" />
                <p className="text-xs font-semibold text-[#0F1833]">No profitability data</p>
                <p className="text-[11px] text-[#64748B] mt-0.5">COGS and gross margin history will appear when orders are logged.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
