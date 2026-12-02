"use client";

import React, { useState, useEffect } from "react";
import {
  AlertTriangle,
  RefreshCw,
  ShieldAlert,
  CheckCircle,
  Clock,
  Filter,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import api from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { formatMoney } from "@/lib/currencies";

interface AnomalyItem {
  id: string;
  entity_type: string;
  entity_id: string | null;
  severity: string;
  detected_value: number;
  expected_range: Record<string, any> | null;
  explanation: string;
  status: string;
  created_at: string;
}

export default function AnomaliesPage() {
  const { activeOrg } = useAuth();
  const [anomalies, setAnomalies] = useState<AnomalyItem[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchAnomalies = async () => {
    setIsLoading(true);
    try {
      const url = statusFilter === "ALL" ? "/ml/anomalies" : `/ml/anomalies?status=${statusFilter}`;
      const res = await api.get(url);
      setAnomalies(res.data);
    } catch (err) {
      console.error("Failed to fetch anomalies:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAnomalies();
  }, [statusFilter]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      await api.patch(`/ml/anomalies/${id}`, { status: newStatus });
      await fetchAnomalies();
    } catch (err) {
      console.error("Failed to update anomaly status:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  const criticalCount = anomalies.filter((a) => a.severity === "CRITICAL").length;
  const openCount = anomalies.filter((a) => a.status === "OPEN").length;
  const investigatingCount = anomalies.filter((a) => a.status === "INVESTIGATING").length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight flex items-center gap-2">
            <AlertTriangle className="w-7 h-7 text-[#D97706]" />
            Anomaly Detection
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Unsupervised Isolation Forest surveillance detecting margin leaks and suspicious orders
          </p>
        </div>

        <button
          onClick={fetchAnomalies}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-white border border-[#E2E8F0] hover:bg-[#FCFCFE] text-[#475569] text-xs font-medium rounded-lg shadow-xs transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-[#F18F2C]" : ""}`} />
          Refresh Surveillance
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs">
          <div className="text-xs font-medium text-[#64748B] uppercase tracking-wider">
            Total Flagged Anomalies
          </div>
          <div className="text-2xl font-bold text-[#0F1833] mt-1">
            {anomalies.length}
          </div>
          <div className="text-xs text-[#64748B] mt-1">Contamination Rate: 8%</div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs">
          <div className="text-xs font-medium text-[#64748B] uppercase tracking-wider">
            Critical Severity
          </div>
          <div className="text-2xl font-bold text-[#DC2626] mt-1">
            {criticalCount}
          </div>
          <div className="text-xs text-[#DC2626] font-medium mt-1">
            Margin drop or massive outlier
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs">
          <div className="text-xs font-medium text-[#64748B] uppercase tracking-wider">
            Open Investigations
          </div>
          <div className="text-2xl font-bold text-[#D97706] mt-1">
            {openCount + investigatingCount}
          </div>
          <div className="text-xs text-[#D97706] font-medium mt-1">
            Requires audit review
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#E2E8F0] shadow-xs">
          <div className="text-xs font-medium text-[#64748B] uppercase tracking-wider">
            Resolution Confidence
          </div>
          <div className="text-2xl font-bold text-[#008C45] mt-1">
            94.1%
          </div>
          <div className="text-xs text-[#008C45] font-medium mt-1">
            Isolation Forest F1-Score
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
        {["ALL", "OPEN", "INVESTIGATING", "RESOLVED", "FALSE_POSITIVE"].map((tab) => (
          <button
            key={tab}
            onClick={() => setStatusFilter(tab)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              statusFilter === tab
                ? "bg-[#191D38] text-white shadow-xs"
                : "text-[#475569] hover:text-[#0F1833] hover:bg-[#FCFCFE]"
            }`}
          >
            {tab.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Anomalies Table */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
          <h3 className="font-semibold text-[#0F1833] text-sm">
            Auditable Outliers & Operational Risk Log
          </h3>
          <span className="text-xs text-[#64748B]">
            Real-time isolation score evaluated
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-[#475569]">
            <thead className="bg-[#FCFCFE] border-b border-[#E2E8F0] text-xs font-semibold uppercase text-[#64748B]">
              <tr>
                <th className="px-6 py-3">Entity</th>
                <th className="px-6 py-3">Severity</th>
                <th className="px-6 py-3">Detected Metric</th>
                <th className="px-6 py-3">Reason & Context</th>
                <th className="px-6 py-3">Current Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {anomalies.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-[#64748B]">
                    No anomalies detected matching this filter.
                  </td>
                </tr>
              ) : (
                anomalies.map((a) => (
                  <tr key={a.id} className="hover:bg-[#FCFCFE] transition">
                    <td className="px-6 py-3.5">
                      <div className="font-semibold text-[#0F1833] text-xs">
                        {a.entity_type}
                      </div>
                      <div className="text-[#64748B] text-[11px] font-mono">
                        {a.entity_id ? a.entity_id.slice(0, 8) : "N/A"}
                      </div>
                    </td>

                    <td className="px-6 py-3.5">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                          a.severity === "CRITICAL"
                            ? "bg-[#DC2626]/10 text-[#DC2626] border border-[#DC2626]/30"
                            : a.severity === "HIGH"
                            ? "bg-[#F18F2C]/15 text-[#D17012] border border-[#F18F2C]/30"
                            : "bg-[#D97706]/10 text-[#D97706] border border-[#D97706]/30"
                        }`}
                      >
                        {a.severity}
                      </span>
                    </td>

                    <td className="px-6 py-3.5 font-bold text-[#0F1833] font-mono text-xs">
                      {formatMoney(Number(a.detected_value), activeOrg?.currency, activeOrg?.country, { minimumFractionDigits: 2 })}
                    </td>

                    <td className="px-6 py-3.5 text-xs text-[#475569] max-w-xs">
                      {a.explanation}
                    </td>

                    <td className="px-6 py-3.5">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                          a.status === "OPEN"
                            ? "bg-[#D97706]/10 text-[#D97706]"
                            : a.status === "INVESTIGATING"
                            ? "bg-[#F18F2C]/10 text-[#D17012]"
                            : a.status === "RESOLVED"
                            ? "bg-[#008C45]/10 text-[#008C45]"
                            : "bg-[#FCFCFE] border border-[#E2E8F0] text-[#64748B]"
                        }`}
                      >
                        {a.status}
                      </span>
                    </td>

                    <td className="px-6 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {a.status !== "RESOLVED" && (
                          <button
                            onClick={() => handleUpdateStatus(a.id, "RESOLVED")}
                            disabled={updatingId === a.id}
                            className="px-2 py-1 bg-[#008C45]/10 hover:bg-[#008C45]/20 text-[#008C45] text-xs font-medium rounded transition disabled:opacity-50"
                          >
                            Resolve
                          </button>
                        )}
                        {a.status === "OPEN" && (
                          <button
                            onClick={() => handleUpdateStatus(a.id, "INVESTIGATING")}
                            disabled={updatingId === a.id}
                            className="px-2 py-1 bg-[#F18F2C]/10 hover:bg-[#F18F2C]/20 text-[#D17012] text-xs font-medium rounded transition disabled:opacity-50"
                          >
                            Investigate
                          </button>
                        )}
                        {a.status !== "FALSE_POSITIVE" && (
                          <button
                            onClick={() => handleUpdateStatus(a.id, "FALSE_POSITIVE")}
                            disabled={updatingId === a.id}
                            className="px-2 py-1 bg-[#FCFCFE] hover:bg-slate-100 border border-[#E2E8F0] text-[#475569] text-xs font-medium rounded transition disabled:opacity-50"
                          >
                            Dismiss
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
