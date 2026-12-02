"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Boxes, AlertTriangle, ShieldCheck, RefreshCw, ArrowRight, CheckCircle2, Inbox } from "lucide-react";
import { apiClient } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { formatMoney } from "@/lib/currencies";

export default function InventoryIntelligencePage() {
  const { activeOrg } = useAuth();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInventory() {
      try {
        setLoading(true);
        const res = await apiClient<any>("/analytics/inventory");
        setData(res);
      } catch (err) {
        console.error("Failed to load inventory intelligence:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchInventory();
  }, [activeOrg]);

  const totalSkus = Number(data?.total_skus || 0);
  const totalValuation = Number(data?.total_inventory_valuation || 0);
  const stockoutCount = Number(data?.stockout_alerts_count || 0);
  const stockAlerts = data?.stockout_alerts || [];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight">Inventory Intelligence</h1>
        <p className="text-sm text-[#64748B]">Real-time stock turnover, safety thresholds, and stockout risk mitigation</p>
      </div>

      {/* KPI Cards (Real Values Only) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Total SKUs Monitored</span>
          <div className="text-2xl font-bold text-[#0F1833] mt-2">{totalSkus.toLocaleString()}</div>
          <span className="text-xs text-[#64748B] mt-1 block">Active catalog items</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Total Inventory Valuation</span>
          <div className="text-2xl font-bold text-[#D17012] mt-2">
            {formatMoney(totalValuation, activeOrg?.currency, activeOrg?.country, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
          <span className="text-xs text-[#64748B] mt-1 block">At standard cost price</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-sm">
          <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Stockout Alerts</span>
          <div className="text-2xl font-bold text-[#D97706] mt-2">{stockoutCount} Products</div>
          <span className="text-xs text-[#475569] mt-1 block">
            {stockoutCount > 0 ? "Below configured reorder point" : "Stock healthy or unrecorded"}
          </span>
        </div>
      </div>

      {/* Reorder Alerts Table */}
      <div className="bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0F1833]">Reorder Priority Alerts</h2>
            <p className="text-xs text-[#64748B]">Products operating beneath safety stock buffers</p>
          </div>
          {stockAlerts.length > 0 && (
            <span className="text-xs font-semibold px-2.5 py-1 bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/30 rounded-lg">
              Dynamic EOQ
            </span>
          )}
        </div>

        {stockAlerts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[#64748B] font-semibold uppercase tracking-wider">
                  <th className="py-2.5 px-3">SKU / Product</th>
                  <th className="py-2.5 px-3">On Hand</th>
                  <th className="py-2.5 px-3">Reorder Point</th>
                  <th className="py-2.5 px-3">Safety Buffer</th>
                  <th className="py-2.5 px-3">Vendor Lead Time</th>
                  <th className="py-2.5 px-3">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-[#475569]">
                {stockAlerts.map((item: any) => (
                  <tr key={item.sku} className="hover:bg-[#FCFCFE] transition-colors">
                    <td className="py-3 px-3 font-semibold text-[#0F1833]">
                      {item.name}
                      <span className="block text-[11px] text-[#64748B] font-normal">{item.sku}</span>
                    </td>
                    <td className="py-3 px-3 font-bold text-[#0F1833]">{item.current_stock} units</td>
                    <td className="py-3 px-3">{item.reorder_point}</td>
                    <td className="py-3 px-3">{item.safety_stock}</td>
                    <td className="py-3 px-3">{item.lead_time_days} days</td>
                    <td className="py-3 px-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.severity === "CRITICAL"
                            ? "bg-[#DC2626]/10 text-[#DC2626]"
                            : "bg-[#D97706]/10 text-[#D97706]"
                        }`}
                      >
                        {item.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-16 text-center bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0] p-6">
            <CheckCircle2 className="w-8 h-8 text-[#008C45] mx-auto mb-2" />
            <p className="text-xs font-semibold text-[#0F1833]">No stockout alerts detected</p>
            <p className="text-[11px] text-[#64748B] max-w-sm mx-auto mt-0.5">
              All inventory levels are currently above reorder points or no inventory transactions have been logged.
            </p>
            <Link
              href="/data-management"
              className="inline-block mt-3 px-3 py-1.5 bg-[#191D38] hover:bg-[#121528] text-white text-xs font-semibold rounded-lg shadow-sm transition-colors"
            >
              Import Inventory Data
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
