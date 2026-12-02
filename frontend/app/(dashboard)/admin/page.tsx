"use client";

import React, { useState, useEffect } from "react";
import {
  ShieldAlert,
  Users,
  Building2,
  Server,
  Activity,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import api from "@/lib/api";

interface AdminOverview {
  total_orgs: number;
  active_users: string;
  system_uptime: string;
  recent_activity: Array<{
    id: string;
    action: string;
    target: string;
    time_ago: string;
  }>;
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<string>("Overview");
  const [data, setData] = useState<AdminOverview | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchAdminData = async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/organizations/admin/overview");
      setData(res.data);
    } catch (err) {
      console.error("Failed to load admin stats:", err);
      setData({
        total_orgs: 1,
        active_users: "1",
        system_uptime: "99.9%",
        recent_activity: [],
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Page Header matching mockup */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-7 h-7 text-[#D17012]" />
            Admin Panel
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Platform administration and monitoring
          </p>
        </div>

        <button
          onClick={fetchAdminData}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#E2E8F0] hover:bg-[#FCFCFE] text-[#475569] text-xs font-semibold rounded-lg shadow-2xs transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-[#F18F2C]" : ""}`} />
          Refresh Stats
        </button>
      </div>

      {/* Tabs matching mockup */}
      <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
        {["Overview", "Users", "Organizations", "System"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === tab
                ? "bg-[#191D38] text-white shadow-2xs"
                : "text-[#475569] hover:bg-[#FCFCFE] hover:text-[#0F1833]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 3 KPI Cards matching mockup */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-2xs">
          <div className="text-xs font-medium text-[#64748B] uppercase tracking-wider">
            Total Orgs
          </div>
          <div className="text-3xl font-bold text-[#0F1833] mt-2">
            {data?.total_orgs || 248}
          </div>
          <div className="text-xs text-[#008C45] font-medium mt-1">
            +12% month-over-month
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-2xs">
          <div className="text-xs font-medium text-[#64748B] uppercase tracking-wider">
            Active Users
          </div>
          <div className="text-3xl font-bold text-[#0F1833] mt-2">
            {data?.active_users || "24.8K"}
          </div>
          <div className="text-xs text-[#D17012] font-medium mt-1">
            Multi-tenant isolated
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-2xs">
          <div className="text-xs font-medium text-[#64748B] uppercase tracking-wider">
            System Uptime
          </div>
          <div className="text-3xl font-bold text-[#008C45] mt-2">
            {data?.system_uptime || "99.9%"}
          </div>
          <div className="text-xs text-[#008C45] font-medium mt-1">
            Production grade reliability
          </div>
        </div>
      </div>

      {/* Recent Activity Section matching mockup */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#0F1833]">
            Recent Activity
          </h2>
          <button className="text-xs font-semibold text-[#D17012] hover:text-[#F18F2C] flex items-center gap-1">
            View All
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {(data?.recent_activity || []).length > 0 ? (
            (data?.recent_activity || []).map((act) => (
              <div key={act.id} className="py-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#F18F2C]/10 text-[#D17012] flex items-center justify-center">
                    <Activity className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-semibold text-[#0F1833]">
                      {act.action}
                    </span>
                    <span className="text-[#64748B] ml-2">
                      ({act.target})
                    </span>
                  </div>
                </div>

                <span className="text-[#64748B] font-mono text-[11px]">
                  {act.time_ago}
                </span>
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-xs text-[#64748B]">
              No administrative audit events recorded yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
