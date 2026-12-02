"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Users, UserCheck, AlertCircle, TrendingUp, ArrowUpRight, ShieldAlert, Sparkles, Inbox } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { apiClient } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { formatMoney } from "@/lib/currencies";

export default function CustomerIntelligencePage() {
  const { activeOrg } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCustomers() {
      try {
        setLoading(true);
        const res = await apiClient<any>("/analytics/customers");
        setData(res);
      } catch (err) {
        console.error("Failed to load customer analytics:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCustomers();
  }, [activeOrg]);

  const totalCustomers = Number(data?.total_customers || 0);
  const segments = data?.segment_distribution || [];
  const topCustomers = data?.top_clv_customers || [];

  const vipSegment = segments.find((s: any) => s.segment === "VIP");
  const vipShare = vipSegment ? `${vipSegment.percentage}%` : "0.0%";
  const atRiskCount = topCustomers.filter((c: any) => c.churn_risk_score >= 0.7).length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight">Customer Intelligence</h1>
        <p className="text-sm text-[#64748B]">Customer segmentation, retention risk, and lifetime value analytics</p>
      </div>

      {/* KPI Cards (Real Data) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Total Active Customers</span>
          <div className="text-2xl font-bold text-[#0F1833] mt-2">{totalCustomers.toLocaleString()}</div>
          <span className="text-xs text-[#64748B] mt-1 block">
            {totalCustomers > 0 ? "Unique customer accounts" : "Awaiting customer import"}
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">High Value Segment (VIP)</span>
          <div className="text-2xl font-bold text-[#D17012] mt-2">{vipShare}</div>
          <span className="text-xs text-[#475569] mt-1 block">
            {totalCustomers > 0 ? "Top revenue contributing tier" : "Awaiting segmentation"}
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">At-Risk Customers</span>
          <div className="text-2xl font-bold text-[#DC2626] mt-2">{atRiskCount} Customers</div>
          <span className="text-xs text-[#475569] mt-1 block">
            {atRiskCount > 0 ? "Churn probability >= 70%" : "No immediate churn alerts"}
          </span>
        </div>
      </div>

      {/* Segments Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-4">
          <h2 className="text-base font-bold text-[#0F1833]">Segment Distribution</h2>
          {segments.length > 0 ? (
            <>
              <div className="w-44 h-44 mx-auto relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={segments} innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="percentage">
                      {segments.map((entry: any, index: number) => {
                        const palette = ["#191D38", "#F18F2C", "#008C45", "#D97706", "#DC2626"];
                        return <Cell key={`cell-${index}`} fill={palette[index % palette.length]} />;
                      })}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 pt-2 border-t border-[#E2E8F0]">
                {segments.map((s: any, index: number) => {
                  const palette = ["#191D38", "#F18F2C", "#008C45", "#D97706", "#DC2626"];
                  return (
                    <div key={s.segment} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: palette[index % palette.length] }}></span>
                        <span className="font-semibold text-[#475569]">{s.segment}</span>
                      </div>
                      <span className="font-bold text-[#0F1833]">{s.percentage}%</span>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="py-12 text-center bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0] p-4">
              <Users className="w-6 h-6 text-[#64748B] mx-auto mb-1.5" />
              <p className="text-xs font-semibold text-[#0F1833]">No customer segments</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">RFM clusters will populate once sales orders are recorded.</p>
            </div>
          )}
        </div>

        {/* Top CLV Customers Table */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#0F1833]">Highest Lifetime Value (CLV)</h2>
              <p className="text-xs text-[#64748B]">Ranked by cumulative purchase value and repeat frequency</p>
            </div>
            {topCustomers.length > 0 && (
              <span className="text-xs font-semibold text-[#D17012] bg-[#F18F2C]/10 border border-[#F18F2C]/20 px-2.5 py-1 rounded-lg">
                Verified CLV Model
              </span>
            )}
          </div>

          {topCustomers.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#E2E8F0] text-[#64748B] font-semibold uppercase tracking-wider">
                    <th className="py-2.5 px-3">Customer</th>
                    <th className="py-2.5 px-3">Segment</th>
                    <th className="py-2.5 px-3">Est. CLV</th>
                    <th className="py-2.5 px-3">Churn Risk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
                  {topCustomers.map((cust: any) => (
                    <tr key={cust.code} className="hover:bg-[#FCFCFE] transition-colors">
                      <td className="py-3 px-3 font-semibold text-[#0F1833]">
                        {cust.name}
                        <span className="block text-[11px] text-[#64748B] font-normal">{cust.code}</span>
                      </td>
                      <td className="py-3 px-3">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            cust.segment === "VIP"
                              ? "bg-[#F18F2C]/15 text-[#D17012]"
                              : cust.segment === "AT_RISK"
                              ? "bg-[#DC2626]/10 text-[#DC2626]"
                              : "bg-[#FCFCFE] border border-[#E2E8F0] text-[#475569]"
                          }`}
                        >
                          {cust.segment}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-semibold text-[#0F1833]">
                        {formatMoney(cust.clv_estimate, activeOrg?.currency, activeOrg?.country, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-[#E2E8F0] h-1.5 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                cust.churn_risk_score > 0.6
                                  ? "bg-[#DC2626]"
                                  : cust.churn_risk_score > 0.3
                                  ? "bg-[#D97706]"
                                  : "bg-[#008C45]"
                              }`}
                              style={{ width: `${Math.min(cust.churn_risk_score * 100, 100)}%` }}
                            ></div>
                          </div>
                          <span className="font-mono text-[11px] text-[#64748B]">
                            {(cust.churn_risk_score * 100).toFixed(0)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-16 text-center bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0] p-6">
              <Inbox className="w-8 h-8 text-[#64748B] mx-auto mb-2" />
              <p className="text-xs font-semibold text-[#0F1833]">No customer records found</p>
              <p className="text-[11px] text-[#64748B] max-w-sm mx-auto mt-0.5">
                Import customer accounts or sales orders with customer IDs in Data Management to evaluate churn risk and lifetime values.
              </p>
              <Link
                href="/data-management"
                className="inline-block mt-3 px-3 py-1.5 bg-[#191D38] hover:bg-[#121528] text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
              >
                Import Customer Data
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
