"use client";

import React, { useState, useEffect } from "react";
import {
  Sliders,
  Play,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  DollarSign,
  Package,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import api from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { getCurrencySymbol, formatMoney } from "@/lib/currencies";

interface SimulationResult {
  scenario_type: string;
  parameter_change_pct: number;
  expected_revenue_change_pct: number;
  expected_profit_change_pct: number;
  expected_gross_margin_pct: number;
  projected_stockout_risk_pct: number;
  current_revenue: number;
  simulated_revenue: number;
  current_profit: number;
  simulated_profit: number;
  curve: Array<{ step: string; revenue: number; profit: number; margin: number }>;
  executive_summary: string;
}

export default function SimulatorPage() {
  const { activeOrg } = useAuth();
  const [activeTab, setActiveTab] = useState<string>("Pricing");
  const [priceReduction, setPriceReduction] = useState<number>(10);
  const [elasticity, setElasticity] = useState<number>(1.6);
  const [simulation, setSimulation] = useState<SimulationResult | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const currCode = activeOrg?.currency || "USD";
  const currCountry = activeOrg?.country;
  const currencySymbol = getCurrencySymbol(currCode, currCountry);
  const fmt = (
    val: number,
    options?: { compact?: boolean; minimumFractionDigits?: number; maximumFractionDigits?: number }
  ) => formatMoney(val, currCode, currCountry, options);

  const runSimulation = async (pct?: number, tab?: string) => {
    setIsRunning(true);
    const chosenPct = pct !== undefined ? pct : priceReduction;
    const chosenType = (tab || activeTab).toUpperCase();
    try {
      const res = await api.post("/simulator/run", {
        scenario_type: chosenType,
        parameter_change_percentage: -1 * Math.abs(chosenPct),
        elasticity_coefficient: elasticity,
      });
      setSimulation(res.data);
    } catch (err) {
      console.error("Simulation run failed:", err);
    } finally {
      setIsRunning(false);
    }
  };

  useEffect(() => {
    runSimulation(10, "Pricing");
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    runSimulation(priceReduction, tab);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Page Header matching mockup */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight flex items-center gap-2">
            <Sliders className="w-7 h-7 text-[#D17012]" />
            What-If Simulator
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Explore business scenarios and evaluate margin, revenue, and stockout impacts before execution
          </p>
        </div>

        <div className="flex items-center gap-2">
          {["Pricing", "Demand", "Inventory", "Costs"].map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition ${
                activeTab === tab
                  ? "bg-[#191D38] text-white shadow-2xs"
                  : "bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#FCFCFE]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Simulation Panel matching mockup */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-2xs space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Controls: Price Reduction Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-1.5">
              Price Reduction
            </label>
            <div className="flex items-center gap-3">
              <span className="text-sm text-[#475569] font-medium">
                Reduce prices by:
              </span>
              <select
                value={priceReduction}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPriceReduction(val);
                  runSimulation(val);
                }}
                className="px-3 py-1.5 bg-[#FCFCFE] border border-[#E2E8F0] rounded-lg text-sm font-semibold text-[#0F1833] focus:outline-hidden focus:ring-2 focus:ring-[#F18F2C]/20 focus:border-[#F18F2C]"
              >
                <option value={5}>5%</option>
                <option value={10}>10%</option>
                <option value={15}>15%</option>
                <option value={20}>20%</option>
                <option value={25}>25%</option>
              </select>
            </div>
            <p className="text-xs text-[#64748B] mt-2">
              Based on empirical price elasticity coefficient ε = {elasticity}
            </p>
          </div>

          {/* Stockout Risk Indicator from mockup */}
          <div className="flex justify-end">
            <div className="px-4 py-2.5 bg-[#D97706]/10 rounded-xl border border-[#D97706]/30 flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-[#D97706] shrink-0" />
              <div>
                <div className="text-xs font-medium text-[#D97706]">
                  Projected Stockout Risk
                </div>
                <div className="text-base font-bold text-[#0F1833]">
                  {simulation?.projected_stockout_risk_pct !== undefined ? `${simulation.projected_stockout_risk_pct}%` : "0.0%"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expected Impact Section matching mockup */}
        <div className="pt-6 border-t border-[#E2E8F0]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-4">
            Expected Impact
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#FCFCFE]">
              <div className="text-xs font-medium text-[#64748B]">Revenue Impact</div>
              <div className="text-2xl font-bold text-[#008C45] mt-1">
                {simulation?.expected_revenue_change_pct !== undefined && simulation.expected_revenue_change_pct !== 0
                  ? `${simulation.expected_revenue_change_pct > 0 ? "+" : ""}${simulation.expected_revenue_change_pct}%`
                  : "0.0%"}
              </div>
              <div className="text-xs text-[#64748B] mt-1">
                {fmt(simulation?.simulated_revenue || 0, { minimumFractionDigits: 0, maximumFractionDigits: 0 })} projected
              </div>
            </div>

            <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#FCFCFE]">
              <div className="text-xs font-medium text-[#64748B]">Profit Impact</div>
              <div className="text-2xl font-bold text-[#008C45] mt-1">
                {simulation?.expected_profit_change_pct !== undefined && simulation.expected_profit_change_pct !== 0
                  ? `${simulation.expected_profit_change_pct > 0 ? "+" : ""}${simulation.expected_profit_change_pct}%`
                  : "0.0%"}
              </div>
              <div className="text-xs text-[#64748B] mt-1">
                {fmt(simulation?.simulated_profit || 0, { minimumFractionDigits: 0, maximumFractionDigits: 0 })} projected
              </div>
            </div>

            <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#FCFCFE]">
              <div className="text-xs font-medium text-[#64748B]">Gross Margin</div>
              <div className="text-2xl font-bold text-[#0F1833] mt-1">
                {simulation?.expected_gross_margin_pct !== undefined
                  ? `${simulation.expected_gross_margin_pct}%`
                  : "0.0%"}
              </div>
              <div className="text-xs text-[#64748B] mt-1">
                {simulation?.current_revenue ? "Wholesale volume efficiency unlocked" : "Awaiting baseline data"}
              </div>
            </div>
          </div>
        </div>

        {/* Trajectory Sparkline Curve matching mockup */}
        {simulation?.curve && (
          <div className="pt-4 border-t border-[#E2E8F0]">
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={simulation.curve}
                  margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis
                    dataKey="step"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "#64748B" }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tick={{ fontSize: 11, fill: "#64748B" }}
                    tickFormatter={(val) => fmt(val, { compact: true })}
                  />
                  <Tooltip
                    formatter={(val: number) => [fmt(val), ""]}
                    contentStyle={{
                      backgroundColor: "#FFFFFF",
                      borderColor: "#E2E8F0",
                      borderRadius: "6px",
                      fontSize: "11px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#E17310"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    name={`Revenue (${currencySymbol})`}
                  />
                  <Line
                    type="monotone"
                    dataKey="profit"
                    stroke="#008C45"
                    strokeWidth={2.5}
                    dot={{ r: 3 }}
                    name={`Profit (${currencySymbol})`}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Action Buttons matching mockup */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
          <button
            onClick={() => runSimulation()}
            disabled={isRunning}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#191D38] hover:bg-[#121528] text-white text-xs font-semibold rounded-lg shadow-2xs transition disabled:opacity-50"
          >
            <Play className={`w-3.5 h-3.5 ${isRunning ? "animate-spin text-[#F18F2C]" : ""}`} />
            {isRunning ? "Simulating..." : "Run Simulation"}
          </button>

          <button className="inline-flex items-center gap-1 text-xs font-semibold text-[#D17012] hover:text-[#F18F2C]">
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
