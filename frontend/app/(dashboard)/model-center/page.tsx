"use client";

import React, { useState, useEffect } from "react";
import {
  Cpu,
  RefreshCw,
  CheckCircle2,
  TrendingUp,
  AlertTriangle,
  Users,
  Box,
  Layers,
  ArrowRight,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import api from "@/lib/api";

interface ModelVersion {
  id: string;
  model_name: string;
  version: string;
  model_type: string;
  status: string;
  metrics: Record<string, any> | null;
  parameters: Record<string, any> | null;
  prediction_count: number;
  drift_status: string;
  last_trained_at: string;
}

interface PerformancePoint {
  month: string;
  accuracy: number;
  f1_score: number;
  mape: number;
}

export default function ModelCenterPage() {
  const [activeTab, setActiveTab] = useState<string>("All Models");
  const [models, setModels] = useState<ModelVersion[]>([]);
  const [performanceData, setPerformanceData] = useState<PerformancePoint[]>([]);
  const [benchmarks, setBenchmarks] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isTraining, setIsTraining] = useState<boolean>(false);
  const [trainingMessage, setTrainingMessage] = useState<string | null>(null);

  const fetchModelData = async () => {
    setIsLoading(true);
    try {
      const [modelsRes, perfRes, benchRes] = await Promise.all([
        api.get("/ml/models"),
        api.get("/ml/performance-history"),
        api.get("/ml/benchmarks"),
      ]);
      setModels(modelsRes.data);
      setPerformanceData(perfRes.data);
      setBenchmarks(benchRes.data);
    } catch (err) {
      console.error("Failed to load ML models:", err);
    } finally {
      setIsLoading(false);
    }
  };


  useEffect(() => {
    fetchModelData();
  }, []);

  const handleRetrainAll = async () => {
    setIsTraining(true);
    setTrainingMessage(null);
    try {
      await api.post("/ml/train", { model_family: "all" });
      setTrainingMessage("Classical ML training completed successfully! Weights and metrics updated.");
      await fetchModelData();
    } catch (err: any) {
      setTrainingMessage(err?.response?.data?.detail || "Training failed or requires more sample data.");
    } finally {
      setIsTraining(false);
    }
  };

  const handleTrainDeepLearning = async () => {
    setIsTraining(true);
    setTrainingMessage(null);
    try {
      await api.post("/ml/train/deep-learning");
      setTrainingMessage("PyTorch Deep Learning pipelines (LSTM + Deep Autoencoder) converged and deployed!");
      await fetchModelData();
    } catch (err: any) {
      setTrainingMessage(err?.response?.data?.detail || "Deep learning training failed.");
    } finally {
      setIsTraining(false);
    }
  };


  // Dynamic cards computed from real trained database models
  const modelCards = models.map((m) => {
    let icon = Cpu;
    let iconBg = "bg-[#F18F2C]/10 text-[#D17012] border-[#F18F2C]/30";
    let metricLabel = "Quality";
    let metricVal = "Trained";

    const mType = (m.model_type || "").toUpperCase();
    if (mType.includes("CHURN") || mType.includes("CUSTOMER")) {
      icon = Users;
      iconBg = "bg-[#D97706]/10 text-[#D97706] border-[#D97706]/30";
      metricLabel = "Accuracy";
      if (m.metrics?.accuracy) metricVal = `${(m.metrics.accuracy * 100).toFixed(1)}%`;
    } else if (mType.includes("FORECAST") || mType.includes("DEMAND")) {
      icon = TrendingUp;
      iconBg = "bg-[#F18F2C]/10 text-[#D17012] border-[#F18F2C]/30";
      metricLabel = "MAPE";
      if (m.metrics?.mape) metricVal = `${Number(m.metrics.mape).toFixed(1)}%`;
    } else if (mType.includes("ANOMALY")) {
      icon = AlertTriangle;
      iconBg = "bg-[#191D38]/10 text-[#191D38] border-[#191D38]/20";
      metricLabel = "F1-Score";
      if (m.metrics?.f1_score) metricVal = `${(m.metrics.f1_score * 100).toFixed(1)}%`;
    }

    return {
      id: m.id,
      name: m.model_name,
      version: m.version,
      type: m.model_type,
      icon,
      iconBg,
      status: m.status,
      metricLabel,
      metricValue: metricVal,
      drift: m.drift_status || "Stable",
      algorithm: m.parameters?.algorithm || m.model_name,
    };
  });

  const filteredCards =
    activeTab === "All Models"
      ? modelCards
      : modelCards.filter((c) => (c.type || "").toLowerCase().includes(activeTab.toLowerCase()));

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight flex items-center gap-2">
            <Cpu className="w-7 h-7 text-[#D17012]" />
            ML Model Center
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Track and manage your AI models, hyperparameters, and production drift status
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#008C45]/10 text-[#008C45] text-xs font-medium rounded-full border border-[#008C45]/30">
            <span className="w-2 h-2 rounded-full bg-[#008C45] animate-pulse" />
            Active Production Pipelines
          </div>

          <button
            onClick={handleRetrainAll}
            disabled={isTraining}
            className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-[#E2E8F0] hover:bg-[#FCFCFE] text-[#475569] text-xs font-medium rounded-lg shadow-2xs transition disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isTraining ? "animate-spin text-[#F18F2C]" : ""}`} />
            Retrain Classical
          </button>

          <button
            onClick={handleTrainDeepLearning}
            disabled={isTraining}
            className="inline-flex items-center gap-2 px-3 py-2 bg-[#191D38] hover:bg-[#121528] text-white text-xs font-medium rounded-lg shadow-xs transition disabled:opacity-50"
          >
            <Layers className="w-3.5 h-3.5 text-[#F18F2C]" />
            Train PyTorch Deep Learning
          </button>
        </div>
      </div>

      {trainingMessage && (
        <div className="p-4 bg-[#F18F2C]/10 border border-[#F18F2C]/30 text-[#0F1833] rounded-lg text-sm flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#D17012] shrink-0" />
          {trainingMessage}
        </div>
      )}

      {/* Filter Tabs matching mockup */}
      <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-3">
        {["All Models", "Customer", "Forecasting", "Anomaly", "Recommendation"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === tab
                ? "bg-[#191D38] text-white shadow-sm"
                : "text-[#475569] hover:text-[#0F1833] hover:bg-[#FCFCFE]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Model Cards Grid */}
      {filteredCards.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredCards.map((model) => {
            const Icon = model.icon;
            return (
              <div
                key={model.id}
                className="bg-white rounded-xl border border-[#E2E8F0] p-5 shadow-xs hover:border-[#F18F2C]/50 transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center border ${model.iconBg}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#0F1833] text-sm">
                        {model.name}
                      </h3>
                      <span className="text-xs text-[#64748B] font-mono">
                        {model.version}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-medium text-[#008C45] bg-[#008C45]/10 px-2 py-0.5 rounded-full border border-[#008C45]/25">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#008C45]" />
                    {model.status}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#64748B] font-medium">
                      {model.metricLabel}:
                    </span>
                    <span className="text-xs font-bold text-[#0F1833] bg-[#FCFCFE] border border-[#E2E8F0] px-2 py-0.5 rounded">
                      {model.metricValue}
                    </span>
                  </div>

                  <span className="text-xs text-[#64748B]">
                    Drift: <span className="text-[#008C45] font-medium">{model.drift}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-10 text-center bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0]">
          <Cpu className="w-8 h-8 text-[#64748B] mx-auto mb-2" />
          <p className="text-xs font-semibold text-[#0F1833]">No machine learning models trained yet</p>
          <p className="text-[11px] text-[#64748B] max-w-sm mx-auto mt-0.5">
            Import sales, customer, or inventory records in Data Management and click &quot;Retrain Classical&quot; or &quot;Train PyTorch Deep Learning&quot; to calibrate predictive models.
          </p>
        </div>
      )}

      {/* Model Performance Chart Section */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-semibold text-[#0F1833]">
              Model Performance
            </h2>
            <p className="text-xs text-[#64748B]">
              Monthly cross-validation accuracy and quality score trends
            </p>
          </div>
          <button className="text-xs font-semibold text-[#D17012] hover:text-[#F18F2C] flex items-center gap-1">
            View Details
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="h-64 w-full">
          {performanceData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={performanceData}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorAcc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E17310" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#E17310" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "#64748B" }}
                />
                <YAxis
                  domain={[80, 100]}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12, fill: "#64748B" }}
                  unit="%"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    borderColor: "#E2E8F0",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="accuracy"
                  stroke="#E17310"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorAcc)"
                  name="Accuracy Score (%)"
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 bg-[#FCFCFE] rounded-xl border border-dashed border-[#E2E8F0]">
              <TrendingUp className="w-8 h-8 text-[#64748B] mb-2" />
              <p className="text-xs font-semibold text-[#0F1833]">No performance history</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">Historical quality metrics will track here after pipeline runs.</p>
            </div>
          )}
        </div>
      </div>

      {/* Classical ML vs Deep Learning Benchmark Section */}
      {benchmarks && (
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#0F1833] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#D17012]" />
                Model Benchmark Matrix: Classical ML vs PyTorch Deep Learning
              </h2>
              <p className="text-xs text-[#64748B]">
                Rigorous evaluation metrics comparing gradient-boosted trees against recurrent & deep autoencoder architectures
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Demand Forecasting Benchmark */}
            <div className="p-4 rounded-lg border border-[#E2E8F0] bg-[#FCFCFE]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                  Demand Forecasting (Multi-Horizon)
                </h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#008C45]/10 text-[#008C45]">
                  {benchmarks.forecasting?.winner}
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center p-2.5 bg-white rounded border border-[#E2E8F0]">
                  <div>
                    <span className="font-semibold text-[#0F1833]">Classical: </span>
                    <span className="text-[#475569]">{benchmarks.forecasting?.classical?.name}</span>
                  </div>
                  <span className="font-bold text-[#0F1833]">
                    MAPE: {(benchmarks.forecasting?.classical?.mape * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between items-center p-2.5 bg-[#F18F2C]/10 rounded border border-[#F18F2C]/30">
                  <div>
                    <span className="font-semibold text-[#0F1833]">Deep Learning: </span>
                    <span className="text-[#D17012]">{benchmarks.forecasting?.deep_learning?.name}</span>
                  </div>
                  <span className="font-bold text-[#D17012]">
                    MAPE: {(benchmarks.forecasting?.deep_learning?.mape * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Anomaly Detection Benchmark */}
            <div className="p-4 rounded-lg border border-[#E2E8F0] bg-[#FCFCFE]">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                  Anomaly Surveillance
                </h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-[#008C45]/10 text-[#008C45]">
                  {benchmarks.anomaly_detection?.winner}
                </span>
              </div>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center p-2.5 bg-white rounded border border-[#E2E8F0]">
                  <div>
                    <span className="font-semibold text-[#0F1833]">Classical: </span>
                    <span className="text-[#475569]">{benchmarks.anomaly_detection?.classical?.name}</span>
                  </div>
                  <span className="font-bold text-[#0F1833]">
                    F1: {(benchmarks.anomaly_detection?.classical?.f1_score * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between items-center p-2.5 bg-[#191D38]/5 rounded border border-[#191D38]/20">
                  <div>
                    <span className="font-semibold text-[#0F1833]">Deep Learning: </span>
                    <span className="text-[#191D38]">{benchmarks.anomaly_detection?.deep_learning?.name}</span>
                  </div>
                  <span className="font-bold text-[#191D38]">
                    F1: {(benchmarks.anomaly_detection?.deep_learning?.f1_score * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Model Registry Details Table */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
          <h3 className="font-semibold text-[#0F1833] text-sm">
            Model Registry & Execution Artifacts
          </h3>
          <span className="text-xs text-[#64748B]">
            MLflow Registry Synchronized
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-[#475569]">
            <thead className="bg-[#FCFCFE] border-b border-[#E2E8F0] text-xs font-semibold uppercase text-[#64748B]">
              <tr>
                <th className="px-6 py-3">Model Name</th>
                <th className="px-6 py-3">Version</th>
                <th className="px-6 py-3">Architecture</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Predictions</th>
                <th className="px-6 py-3">Drift Health</th>
                <th className="px-6 py-3">Last Retrained</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {models.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-8 text-center text-[#64748B]">
                    No models registered yet. Click &quot;Retrain Models&quot; to initialize pipelines.
                  </td>
                </tr>
              ) : (
                models.map((m) => (
                  <tr key={m.id} className="hover:bg-[#FCFCFE] transition">
                    <td className="px-6 py-3.5 font-medium text-[#0F1833] capitalize">
                      {m.model_name.replace(/_/g, " ")}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-xs text-[#64748B]">
                      {m.version}
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#475569]">
                      {m.model_type}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium bg-[#008C45]/10 text-[#008C45] border border-[#008C45]/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#008C45]" />
                        {m.status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 font-medium text-[#0F1833]">
                      {m.prediction_count.toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5">
                      <span className="text-xs font-semibold text-[#008C45]">
                        {m.drift_status}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#64748B]">
                      {new Date(m.last_trained_at).toLocaleString()}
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
