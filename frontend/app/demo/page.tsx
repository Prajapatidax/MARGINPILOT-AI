"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Play,
  Volume2,
  VolumeX,
  CheckCircle2,
  ArrowRight,
  Send,
  Loader2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import MarketingNavbar from "@/components/layout/MarketingNavbar";
import MarketingFooter from "@/components/layout/MarketingFooter";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";
const ENV_DEMO_VIDEO_URL = process.env.NEXT_PUBLIC_DEMO_VIDEO_URL || "";

interface DemoChapter {
  time: string;
  seconds: number;
  title: string;
  desc: string;
  tag: string;
}

const DEMO_CHAPTERS: DemoChapter[] = [
  {
    time: "0:00",
    seconds: 0,
    title: "Platform Overview & Multi-Tenant Onboarding",
    desc: "Creating an isolated organization, selecting business category, and uploading CSV/XLSX data with intelligent column mapping.",
    tag: "Onboarding",
  },
  {
    time: "0:18",
    seconds: 18,
    title: "Real-Time Sales & Margin Analytics",
    desc: "Sub-second database queries across millions of rows calculating exact gross profit, net margin, and revenue trends.",
    tag: "Financial Intelligence",
  },
  {
    time: "0:36",
    seconds: 36,
    title: "Machine Learning: Churn & Forecasting",
    desc: "Exploring XGBoost churn risk models with SHAP feature attributions and 90-day PyTorch LSTM demand forecasts.",
    tag: "Machine Learning",
  },
  {
    time: "0:54",
    seconds: 54,
    title: "AI Copilot: Verified SQL Querying",
    desc: "Asking natural language questions like 'Why did revenue decline last month?' and receiving verified database metrics.",
    tag: "AI Copilot",
  },
  {
    time: "1:12",
    seconds: 72,
    title: "What-If Business Scenario Simulator",
    desc: "Simulating 10% price reductions and wholesale volume discounts to evaluate projected profit impact before execution.",
    tag: "Decision Automation",
  },
];

function formatTime(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "0:00";
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function DemoPage() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoUrl, setVideoUrl] = useState<string>(ENV_DEMO_VIDEO_URL);
  const [videoLoading, setVideoLoading] = useState<boolean>(!ENV_DEMO_VIDEO_URL);
  const [videoError, setVideoError] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(90);
  const [bookSubmitted, setBookSubmitted] = useState(false);

  const loadDemoVideo = useCallback(async () => {
    if (ENV_DEMO_VIDEO_URL) {
      setVideoUrl(ENV_DEMO_VIDEO_URL);
      setVideoLoading(false);
      setVideoError(null);
      return;
    }

    setVideoLoading(true);
    setVideoError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/public/demo-video`, {
        cache: "no-store",
      });
      if (!response.ok) {
        throw new Error(`Unable to fetch demo video (${response.status})`);
      }
      const data = await response.json();
      if (!data?.url) {
        throw new Error("Demo video URL was missing from server response.");
      }
      setVideoUrl(data.url);
    } catch (err) {
      setVideoError(
        err instanceof Error
          ? err.message
          : "Unable to load demo video from storage."
      );
    } finally {
      setVideoLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDemoVideo();
  }, [loadDemoVideo]);

  const handleSelectChapter = (idx: number) => {
    setActiveChapter(idx);
    const targetSeconds = DEMO_CHAPTERS[idx].seconds;
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const clamped = duration > 0 ? Math.min(targetSeconds, Math.max(duration - 0.5, 0)) : targetSeconds;
    videoEl.currentTime = clamped;
    setCurrentTime(clamped);
    videoEl.play().catch(() => {});
  };

  const handleTogglePlay = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  };

  const handleToggleMute = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const nextMuted = !videoEl.muted;
    videoEl.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleTimeUpdate = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    const now = videoEl.currentTime;
    setCurrentTime(now);

    let matchedIndex = 0;
    for (let i = 0; i < DEMO_CHAPTERS.length; i++) {
      if (now >= DEMO_CHAPTERS[i].seconds) {
        matchedIndex = i;
      }
    }
    setActiveChapter(matchedIndex);
  };

  return (
    <div className="min-h-screen bg-[#FCFCFE] text-[#0F1833] font-sans selection:bg-[#F18F2C] selection:text-white flex flex-col">
      <MarketingNavbar />

      {/* Hero */}
      <section className="pt-16 pb-12 px-6 max-w-7xl mx-auto text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F18F2C]/10 border border-[#F18F2C]/20 text-[#D17012] text-xs font-semibold">
          <Play className="w-3 h-3 fill-current" />
          Product Walkthrough Tour
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0F1833] tracking-tight max-w-3xl mx-auto">
          See <span className="text-[#D17012]">MarginPilot AI</span> in Action
        </h1>
        <p className="text-sm sm:text-base text-[#475569] max-w-2xl mx-auto">
          Watch how enterprises convert operational records into verified profit growth, automated demand forecasts, and calibrated what-if decision simulations.
        </p>
      </section>

      {/* Video Player & Interactive Chapters */}
      <section className="pb-20 px-6 max-w-6xl mx-auto w-full">
        <div className="bg-[#0F1833] rounded-3xl overflow-hidden shadow-2xl border border-white/10">
          {/* Top Video Status Header */}
          <div className="px-6 py-3.5 bg-[#0F1833] border-b border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-300">
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-1 rounded-full bg-[#F18F2C]/20 text-[#F18F2C] font-semibold border border-[#F18F2C]/30">
                {DEMO_CHAPTERS[activeChapter].tag}
              </span>
              <span className="font-semibold text-white hidden sm:inline">
                {DEMO_CHAPTERS[activeChapter].title}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] text-slate-400">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
              <button
                type="button"
                onClick={handleToggleMute}
                disabled={!videoUrl || !!videoError}
                className="hover:text-white transition-colors disabled:opacity-40"
                aria-label="Toggle mute"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <Link
                href="/dashboard"
                className="px-3 py-1 rounded-md bg-[#F18F2C] hover:bg-[#D17012] text-white font-semibold text-[11px] transition-colors"
              >
                Open Live App
              </Link>
            </div>
          </div>

          {/* Main HTML5 Video Viewport */}
          <div className="aspect-video w-full bg-[#0F1833] relative flex items-center justify-center overflow-hidden">
            {videoLoading && (
              <div className="flex flex-col items-center gap-3 text-slate-300 text-xs">
                <Loader2 className="w-8 h-8 animate-spin text-[#F18F2C]" />
                <span>Loading MarginPilot AI product tour...</span>
              </div>
            )}

            {!videoLoading && videoError && (
              <div className="max-w-md text-center p-6 space-y-3">
                <AlertCircle className="w-8 h-8 text-[#F18F2C] mx-auto" />
                <p className="text-sm font-semibold text-white">
                  Unable to load product demo video
                </p>
                <p className="text-xs text-slate-400">{videoError}</p>
                <button
                  type="button"
                  onClick={loadDemoVideo}
                  className="px-4 py-2 rounded-full bg-[#F18F2C] hover:bg-[#D17012] text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retry</span>
                </button>
              </div>
            )}

            {!videoLoading && !videoError && videoUrl && (
              <>
                <video
                  ref={videoRef}
                  src={videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  muted={isMuted}
                  onLoadedMetadata={() => {
                    if (videoRef.current?.duration) {
                      setDuration(videoRef.current.duration);
                    }
                  }}
                  onTimeUpdate={handleTimeUpdate}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onVolumeChange={() => {
                    if (videoRef.current) {
                      setIsMuted(videoRef.current.muted);
                    }
                  }}
                  onError={() => {
                    setVideoError("Video stream failed to load. Please retry.");
                  }}
                  className="w-full h-full object-contain bg-[#0F1833]"
                />

                {!isPlaying && currentTime === 0 && (
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="absolute px-6 py-3 rounded-full bg-[#F18F2C] hover:bg-[#D17012] text-white font-semibold text-xs shadow-xl transition-all inline-flex items-center gap-2"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Watch Product Tour</span>
                  </button>
                )}
              </>
            )}
          </div>

          {/* Chapter Selector Playlist */}
          <div className="p-6 bg-[#191D38] border-t border-white/10 grid grid-cols-1 md:grid-cols-5 gap-3">
            {DEMO_CHAPTERS.map((ch, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectChapter(idx)}
                className={`p-3 rounded-2xl text-left border transition-all ${
                  activeChapter === idx
                    ? "bg-[#0F1833] border-[#F18F2C] shadow-sm"
                    : "bg-[#0F1833]/50 border-white/10 hover:bg-[#0F1833]/80"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                  <span className="font-mono text-[#F18F2C] font-bold">{ch.time}</span>
                  <span className="text-[10px] uppercase font-semibold text-slate-400">Ch {idx + 1}</span>
                </div>
                <h4 className="text-xs font-bold text-white line-clamp-1">{ch.title}</h4>
              </button>
            ))}
          </div>
        </div>

        {/* Demo Experience Actions */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="p-8 rounded-3xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-[#0F1833]">Want to test it with your real data?</h3>
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
              Create an organization account and upload a sample CSV. Our statistical column mapper automatically parses order numbers, customer IDs, and unit economics in seconds.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <Link
                href="/register"
                className="px-6 py-3 bg-[#191D38] hover:bg-[#121528] text-white font-semibold text-xs rounded-xl shadow transition-colors flex items-center gap-2"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/dashboard"
                className="px-6 py-3 bg-[#FCFCFE] border border-[#E2E8F0] hover:bg-slate-100 text-[#0F1833] font-semibold text-xs rounded-xl transition-colors"
              >
                Launch Sandbox
              </Link>
            </div>
          </div>

          {/* Book 1-on-1 Form */}
          <div className="p-8 rounded-3xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-[#0F1833]">Book a Private Technical Demo</h3>
            <p className="text-xs text-[#64748B]">
              Schedule a 30-minute walkthrough with our Principal AI Architects to evaluate ERP connectors and custom deep learning models.
            </p>

            {bookSubmitted ? (
              <div className="p-4 rounded-2xl bg-[#008C45]/10 border border-[#008C45]/30 text-[#008C45] text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#008C45] shrink-0" />
                <span>Thank you! Our solutions team will contact you within 2 business hours.</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookSubmitted(true);
                }}
                className="space-y-3 text-xs"
              >
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="First Name"
                    className="p-2.5 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Company Name"
                    className="p-2.5 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                  />
                </div>
                <input
                  type="email"
                  required
                  placeholder="Work Email (e.g. name@company.com)"
                  className="w-full p-2.5 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#191D38] hover:bg-[#121528] text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Request Dedicated Session</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
