"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BarChart3,
  Brain,
  MessageSquareText,
  Lightbulb,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Factory,
  Boxes,
  Truck,
  ArrowRight,
  Play,
  TrendingUp,
  Sparkles,
  Users,
  Clock,
  ChevronDown,
  LayoutDashboard,
  CheckCircle2,
  AlertTriangle,
  Flame,
} from "lucide-react";
import MarketingNavbar from "@/components/layout/MarketingNavbar";
import MarketingFooter from "@/components/layout/MarketingFooter";
import { useAuth } from "@/lib/auth-context";

export default function HomePage() {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState("Last 12 Months");

  return (
    <div className="min-h-screen bg-[#FCFCFE] text-[#0F1833] font-sans selection:bg-[#191D38] selection:text-white flex flex-col antialiased">
      {/* Navigation matching mockup */}
      <MarketingNavbar />

      {/* =========================================================================
          HERO SECTION
         ========================================================================= */}
      <section className="relative pt-10 pb-20 px-6 max-w-7xl mx-auto overflow-hidden">
        {/* Subtle decorative background gradient glows */}
        <div className="absolute top-0 right-10 w-96 h-96 bg-[#F18F2C]/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-40 left-10 w-72 h-72 bg-[#191D38]/5 rounded-full blur-2xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-6 space-y-5">
            {/* Tag Pill */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F18F2C]/10 border border-[#F18F2C]/30 text-[#D17012] text-xs font-bold tracking-tight shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#F18F2C]" />
              <span>MarginPilot AI</span>
            </div>

            {/* Bold Headline matching mockup */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#0F1833] tracking-tight leading-[1.08]">
              Predict. Optimize.
              <span className="text-[#F18F2C] block mt-1">Grow.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg font-bold text-[#0F1833] leading-snug pt-1">
              Your AI-powered business intelligence platform for higher profits and smarter decisions.
            </p>

            {/* Narrative description */}
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-lg">
              Unify your business data, forecast demand, optimize inventory, and get AI-driven recommendations — all in one powerful platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              {user ? (
                <Link
                  href="/dashboard"
                  className="px-7 py-3 bg-[#191D38] hover:bg-[#121528] text-white font-bold text-xs sm:text-sm rounded-full shadow-md transition-all hover:shadow-lg flex items-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4 text-[#F18F2C]" />
                  <span>Enter Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : (
                <>
                  <Link
                    href="/register"
                    className="px-7 py-3 bg-[#191D38] hover:bg-[#121528] text-white font-bold text-xs sm:text-sm rounded-full shadow-md transition-all hover:shadow-lg flex items-center gap-2"
                  >
                    <span>Start Free Trial</span>
                    <ArrowRight className="w-4 h-4 text-[#F18F2C]" />
                  </Link>

                  <Link
                    href="/demo"
                    className="px-6 py-3 border-2 border-[#191D38] text-[#191D38] hover:bg-[#191D38]/5 font-bold text-xs sm:text-sm rounded-full transition flex items-center gap-2 bg-white"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#F18F2C] text-[#F18F2C]" />
                    <span>Watch Demo</span>
                  </Link>
                </>
              )}
            </div>

            {/* Engine Trust Badges */}
            <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-[#E2E8F0] text-xs font-semibold text-[#64748B]">
              {/* Google Gemini Badge */}
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>
                  Powered by <strong className="text-[#0F1833]">Google Gemini</strong>
                </span>
              </div>

              <div className="w-1.5 h-1.5 rounded-full bg-[#E2E8F0] hidden sm:block" />

              <span>Advanced ML + Deep Learning</span>
            </div>
          </div>

          {/* Right Column: "Business Overview" Mockup Card */}
          <div className="lg:col-span-6 relative">
            {/* Atmospheric glow behind card */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-[#F18F2C]/15 to-[#191D38]/15 rounded-3xl blur-xl -z-10" />

            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl p-5 sm:p-6 space-y-4">
              {/* Card Header */}
              <div className="flex items-center justify-between pb-1 border-b border-[#E2E8F0]">
                <h3 className="text-sm font-bold text-[#0F1833]">Business Overview</h3>
                <div className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-[#475569] bg-[#FCFCFE] border border-[#E2E8F0] rounded-lg cursor-pointer">
                  <span>{timeRange}</span>
                  <ChevronDown className="w-3 h-3 text-[#64748B]" />
                </div>
              </div>

              {/* 4 Mini KPI Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="p-2.5 bg-[#FCFCFE] border border-[#E2E8F0] rounded-xl">
                  <span className="text-[10px] font-medium text-[#64748B] block">Total Revenue</span>
                  <div className="text-base font-extrabold text-[#0F1833] mt-0.5">₹24.8L</div>
                  <span className="text-[10px] font-bold text-[#008C45] flex items-center gap-0.5 mt-0.5">
                    ↑ 12.5%
                  </span>
                </div>

                <div className="p-2.5 bg-[#FCFCFE] border border-[#E2E8F0] rounded-xl">
                  <span className="text-[10px] font-medium text-[#64748B] block">Profit Margin</span>
                  <div className="text-base font-extrabold text-[#0F1833] mt-0.5">18.7%</div>
                  <span className="text-[10px] font-bold text-[#008C45] flex items-center gap-0.5 mt-0.5">
                    ↑ 2.1%
                  </span>
                </div>

                <div className="p-2.5 bg-[#FCFCFE] border border-[#E2E8F0] rounded-xl">
                  <span className="text-[10px] font-medium text-[#64748B] block">Inventory Health</span>
                  <div className="text-base font-extrabold text-[#0F1833] mt-0.5">92%</div>
                  <span className="text-[10px] font-bold text-[#008C45] flex items-center gap-0.5 mt-0.5">
                    ↑ 4.3%
                  </span>
                </div>

                <div className="p-2.5 bg-[#FCFCFE] border border-[#E2E8F0] rounded-xl">
                  <span className="text-[10px] font-medium text-[#64748B] block">Customer Growth</span>
                  <div className="text-base font-extrabold text-[#0F1833] mt-0.5">+24%</div>
                  <span className="text-[10px] font-bold text-[#008C45] flex items-center gap-0.5 mt-0.5">
                    ↑ 6.7%
                  </span>
                </div>
              </div>

              {/* Chart & Insights Row matching mockup */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-1">
                {/* Revenue Trend Chart (8 cols) */}
                <div className="sm:col-span-7 bg-[#FCFCFE] border border-[#E2E8F0] rounded-xl p-3 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#0F1833]">Revenue Trend</span>
                    <div className="flex items-center gap-3 text-[10px] font-semibold">
                      <div className="flex items-center gap-1 text-[#E17310]">
                        <span className="w-2 h-2 rounded-full bg-[#E17310]" />
                        <span>Actual</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#F18F2C]">
                        <span className="w-2 h-2 rounded-full bg-[#F18F2C]" />
                        <span>Forecast</span>
                      </div>
                    </div>
                  </div>

                  {/* High Fidelity Interactive SVG Line Chart */}
                  <div className="h-36 w-full relative">
                    <svg className="w-full h-full overflow-visible" viewBox="0 0 280 120" preserveAspectRatio="none">
                      {/* Grid lines */}
                      <line x1="0" y1="20" x2="280" y2="20" stroke="#E2E8F0" strokeDasharray="2 2" strokeWidth="1" />
                      <line x1="0" y1="50" x2="280" y2="50" stroke="#E2E8F0" strokeDasharray="2 2" strokeWidth="1" />
                      <line x1="0" y1="80" x2="280" y2="80" stroke="#E2E8F0" strokeDasharray="2 2" strokeWidth="1" />
                      <line x1="0" y1="110" x2="280" y2="110" stroke="#E2E8F0" strokeWidth="1" />

                      {/* Area Fill */}
                      <defs>
                        <linearGradient id="actualGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#E17310" stopOpacity="0.25" />
                          <stop offset="100%" stopColor="#E17310" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Actual Curve Area */}
                      <path
                        d="M 10 95 Q 35 90 60 85 T 110 82 T 160 65 T 210 50 L 210 110 L 10 110 Z"
                        fill="url(#actualGrad)"
                      />

                      {/* Actual Trend Line */}
                      <path
                        d="M 10 95 Q 35 90 60 85 T 110 82 T 160 65 T 210 50"
                        fill="none"
                        stroke="#E17310"
                        strokeWidth="2.5"
                      />

                      {/* Forecast Continuation Line */}
                      <path
                        d="M 210 50 Q 235 42 270 30"
                        fill="none"
                        stroke="#F18F2C"
                        strokeWidth="2.5"
                        strokeDasharray="4 3"
                      />

                      {/* Data Dots */}
                      <circle cx="10" cy="95" r="2.5" fill="#E17310" />
                      <circle cx="60" cy="85" r="2.5" fill="#E17310" />
                      <circle cx="110" cy="82" r="2.5" fill="#E17310" />
                      <circle cx="160" cy="65" r="2.5" fill="#E17310" />
                      <circle cx="210" cy="50" r="3.5" fill="#E17310" stroke="#ffffff" strokeWidth="1.5" />
                      <circle cx="270" cy="30" r="3" fill="#F18F2C" />
                    </svg>
                  </div>

                  {/* Chart Months Axis */}
                  <div className="flex justify-between text-[9px] font-semibold text-[#64748B] pt-1">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                    <span>Jul</span>
                    <span>Aug</span>
                    <span>Sep</span>
                    <span>Oct</span>
                    <span>Nov</span>
                    <span>Dec</span>
                  </div>
                </div>

                {/* AI Insights Side Panel (5 cols) */}
                <div className="sm:col-span-5 bg-[#FCFCFE] border border-[#E2E8F0] rounded-xl p-3 flex flex-col justify-between space-y-2.5">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F1833] mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#F18F2C]" />
                      <span>AI Insights</span>
                    </div>

                    <div className="space-y-2 text-[11px] leading-snug">
                      <div className="flex items-start gap-1.5 text-[#475569]">
                        <span className="text-[#F18F2C] font-bold shrink-0">✦</span>
                        <span>
                          Sales expected to grow by <strong className="text-[#0F1833]">18% next month</strong>.
                        </span>
                      </div>

                      <div className="flex items-start gap-1.5 text-[#475569]">
                        <span className="text-[#D97706] font-bold shrink-0">✦</span>
                        <span>
                          Stock risk: <strong className="text-[#0F1833]">3 products</strong> may run out.
                        </span>
                      </div>

                      <div className="flex items-start gap-1.5 text-[#475569]">
                        <span className="text-[#DC2626] font-bold shrink-0">✦</span>
                        <span>
                          Low margin detected in <strong className="text-[#0F1833]">2 categories</strong>.
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/simulator"
                    className="text-[11px] font-bold text-[#D17012] hover:text-[#F18F2C] flex items-center gap-1 pt-1 border-t border-[#E2E8F0]"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: A Complete Business Intelligence Suite
         ========================================================================= */}
      <section className="py-16 px-6 bg-[#FCFCFE] border-y border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Section Header */}
          <div className="text-center space-y-1.5 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1833] tracking-tight">
              A Complete Business Intelligence Suite
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B]">
              Everything you need to understand, predict and grow your business.
            </p>
          </div>

          {/* 6 Feature Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Card 1 */}
            <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs hover:shadow-md hover:border-[#F18F2C]/40 transition-all text-center flex flex-col items-center group">
              <div className="w-10 h-10 rounded-xl bg-[#191D38]/5 text-[#191D38] group-hover:bg-[#191D38] group-hover:text-[#F18F2C] flex items-center justify-center mb-3 group-hover:scale-110 transition-all">
                <BarChart3 className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h3 className="text-xs font-bold text-[#0F1833] mb-1">Advanced Analytics</h3>
              <p className="text-[11px] text-[#475569] leading-relaxed">
                Interactive dashboards &amp; real-time insights
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs hover:shadow-md hover:border-[#F18F2C]/40 transition-all text-center flex flex-col items-center group">
              <div className="w-10 h-10 rounded-xl bg-[#191D38]/5 text-[#191D38] group-hover:bg-[#191D38] group-hover:text-[#F18F2C] flex items-center justify-center mb-3 group-hover:scale-110 transition-all">
                <Brain className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h3 className="text-xs font-bold text-[#0F1833] mb-1">Predictive AI</h3>
              <p className="text-[11px] text-[#475569] leading-relaxed">
                Forecast demand, detect risks &amp; find opportunities
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs hover:shadow-md hover:border-[#F18F2C]/40 transition-all text-center flex flex-col items-center group">
              <div className="w-10 h-10 rounded-xl bg-[#191D38]/5 text-[#191D38] group-hover:bg-[#191D38] group-hover:text-[#F18F2C] flex items-center justify-center mb-3 group-hover:scale-110 transition-all">
                <MessageSquareText className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h3 className="text-xs font-bold text-[#0F1833] mb-1">AI Copilot</h3>
              <p className="text-[11px] text-[#475569] leading-relaxed">
                Ask anything, get smart business advice
              </p>
            </div>

            {/* Card 4 */}
            <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs hover:shadow-md hover:border-[#F18F2C]/40 transition-all text-center flex flex-col items-center group">
              <div className="w-10 h-10 rounded-xl bg-[#191D38]/5 text-[#191D38] group-hover:bg-[#191D38] group-hover:text-[#F18F2C] flex items-center justify-center mb-3 group-hover:scale-110 transition-all">
                <Lightbulb className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h3 className="text-xs font-bold text-[#0F1833] mb-1">What-If Simulator</h3>
              <p className="text-[11px] text-[#475569] leading-relaxed">
                Plan scenarios &amp; see the impact instantly
              </p>
            </div>

            {/* Card 5 */}
            <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs hover:shadow-md hover:border-[#F18F2C]/40 transition-all text-center flex flex-col items-center group">
              <div className="w-10 h-10 rounded-xl bg-[#191D38]/5 text-[#191D38] group-hover:bg-[#191D38] group-hover:text-[#F18F2C] flex items-center justify-center mb-3 group-hover:scale-110 transition-all">
                <Settings2 className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h3 className="text-xs font-bold text-[#0F1833] mb-1">Optimization</h3>
              <p className="text-[11px] text-[#475569] leading-relaxed">
                Improve margins, reduce operational costs
              </p>
            </div>

            {/* Card 6 */}
            <div className="bg-white p-5 rounded-2xl border border-[#E2E8F0] shadow-2xs hover:shadow-md hover:border-[#F18F2C]/40 transition-all text-center flex flex-col items-center group">
              <div className="w-10 h-10 rounded-xl bg-[#191D38]/5 text-[#191D38] group-hover:bg-[#191D38] group-hover:text-[#F18F2C] flex items-center justify-center mb-3 group-hover:scale-110 transition-all">
                <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
              </div>
              <h3 className="text-xs font-bold text-[#0F1833] mb-1">Secure &amp; Reliable</h3>
              <p className="text-[11px] text-[#475569] leading-relaxed">
                Enterprise-grade security &amp; privacy
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: Built for Every Business Industry
         ========================================================================= */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-1.5 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1833] tracking-tight">
            Built for Every Business Industry
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Tailored solutions for your industry&apos;s unique needs
          </p>
        </div>

        {/* 4 Industry Cards with Real Photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Industry 1: Retail */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="h-44 w-full relative overflow-hidden bg-[#FCFCFE]">
                <Image
                  src="/images/retail.jpg"
                  alt="Retail Storefront"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#D17012] font-bold text-sm">
                  <ShoppingCart className="w-4 h-4 text-[#F18F2C]" />
                  <h3 className="text-[#0F1833] font-bold text-sm">Retail</h3>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Manage inventory, boost sales and improve customer loyalty.
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <Link
                href="/industries#retail"
                className="text-xs font-bold text-[#D17012] hover:text-[#F18F2C] inline-flex items-center gap-1 group-hover:gap-1.5 transition-all"
              >
                <span>Explore Retail</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Industry 2: Manufacturing */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="h-44 w-full relative overflow-hidden bg-[#FCFCFE]">
                <Image
                  src="/images/manufacturing.jpg"
                  alt="Manufacturing Plant"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#D17012] font-bold text-sm">
                  <Factory className="w-4 h-4 text-[#F18F2C]" />
                  <h3 className="text-[#0F1833] font-bold text-sm">Manufacturing</h3>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Optimize production, predict maintenance &amp; reduce waste.
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <Link
                href="/industries#manufacturing"
                className="text-xs font-bold text-[#D17012] hover:text-[#F18F2C] inline-flex items-center gap-1 group-hover:gap-1.5 transition-all"
              >
                <span>Explore Manufacturing</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Industry 3: Wholesale */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="h-44 w-full relative overflow-hidden bg-[#FCFCFE]">
                <Image
                  src="/images/wholesale.jpg"
                  alt="Wholesale Logistics Warehouse"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#D17012] font-bold text-sm">
                  <Boxes className="w-4 h-4 text-[#F18F2C]" />
                  <h3 className="text-[#0F1833] font-bold text-sm">Wholesale</h3>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Analyze profitability, manage bulk orders &amp; grow faster.
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <Link
                href="/industries#wholesale"
                className="text-xs font-bold text-[#D17012] hover:text-[#F18F2C] inline-flex items-center gap-1 group-hover:gap-1.5 transition-all"
              >
                <span>Explore Wholesale</span>
                <span>→</span>
              </Link>
            </div>
          </div>

          {/* Industry 4: Distribution */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group">
            <div>
              <div className="h-44 w-full relative overflow-hidden bg-[#FCFCFE]">
                <Image
                  src="/images/distribution.jpg"
                  alt="Distribution Fleet Logistics"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#D17012] font-bold text-sm">
                  <Truck className="w-4 h-4 text-[#F18F2C]" />
                  <h3 className="text-[#0F1833] font-bold text-sm">Distribution</h3>
                </div>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Plan logistics, avoid delays &amp; optimize supply chain.
                </p>
              </div>
            </div>
            <div className="px-5 pb-5">
              <Link
                href="/industries#distribution"
                className="text-xs font-bold text-[#D17012] hover:text-[#F18F2C] inline-flex items-center gap-1 group-hover:gap-1.5 transition-all"
              >
                <span>Explore Distribution</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: Powered by Cutting-Edge AI & Machine Learning
         ========================================================================= */}
      <section className="py-8 px-6 max-w-7xl mx-auto w-full">
        <div className="bg-gradient-to-r from-orange-50/40 via-white to-[#FCFCFE] border border-[#E2E8F0] rounded-3xl p-8 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Heading and Learn More */}
            <div className="lg:col-span-4 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1833] tracking-tight leading-tight">
                Powered by Cutting-Edge AI &amp; Machine Learning
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Leverage the best of AI technology for smarter, data-driven decisions.
              </p>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#191D38] hover:bg-[#121528] text-white font-bold text-xs rounded-xl shadow-xs transition"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F18F2C]" />
              </Link>
            </div>

            {/* Middle Column: 4 Technology Badges Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {/* Google Gemini */}
              <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-[#E2E8F0] shadow-2xs space-y-1">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span className="text-xs font-bold text-[#0F1833]">Google Gemini</span>
                </div>
                <p className="text-[10px] text-[#64748B] leading-tight">
                  Conversational AI &amp; deep insights
                </p>
              </div>

              {/* ML Models */}
              <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-[#E2E8F0] shadow-2xs space-y-1">
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4 text-[#F18F2C] shrink-0" />
                  <span className="text-xs font-bold text-[#0F1833]">ML Models</span>
                </div>
                <p className="text-[10px] text-[#64748B] leading-tight">
                  Forecasting, churn &amp; anomaly detection
                </p>
              </div>

              {/* Deep Learning */}
              <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-[#E2E8F0] shadow-2xs space-y-1">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#008C45] shrink-0" />
                  <span className="text-xs font-bold text-[#0F1833]">Deep Learning</span>
                </div>
                <p className="text-[10px] text-[#64748B] leading-tight">
                  Advanced pattern recognition
                </p>
              </div>

              {/* MLOps */}
              <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl border border-[#E2E8F0] shadow-2xs space-y-1">
                <div className="flex items-center gap-2">
                  <Settings2 className="w-4 h-4 text-[#191D38] shrink-0" />
                  <span className="text-xs font-bold text-[#0F1833]">MLOps</span>
                </div>
                <p className="text-[10px] text-[#64748B] leading-tight">
                  Automated training &amp; deployment
                </p>
              </div>
            </div>

            {/* Right Column: 3D AI Chip Graphic */}
            <div className="lg:col-span-3 flex justify-center">
              <div className="w-48 h-48 rounded-2xl overflow-hidden border-2 border-[#191D38]/30 shadow-lg relative bg-[#191D38]">
                <Image
                  src="/images/ai-chip.jpg"
                  alt="AI Semiconductor Processor"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: See the Real Business Impact
         ========================================================================= */}
      <section className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="space-y-1.5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F1833] tracking-tight">
            See the Real Business Impact
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B]">
            Measurable results for sustainable growth
          </p>
        </div>

        {/* Stats & Testimonial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Stats Grid (8 cols) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-3.5">
            {/* Stat 1 */}
            <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-2xs text-center flex flex-col items-center justify-center space-y-1.5">
              <div className="w-8 h-8 rounded-lg bg-[#008C45]/10 text-[#008C45] flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#0F1833]">+30%</div>
              <div className="text-[11px] font-semibold text-[#64748B]">Profitability</div>
            </div>

            {/* Stat 2 */}
            <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-2xs text-center flex flex-col items-center justify-center space-y-1.5">
              <div className="w-8 h-8 rounded-lg bg-[#F18F2C]/10 text-[#D17012] flex items-center justify-center">
                <Boxes className="w-4 h-4" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#0F1833]">-40%</div>
              <div className="text-[11px] font-semibold text-[#64748B]">Inventory Cost</div>
            </div>

            {/* Stat 3 */}
            <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-2xs text-center flex flex-col items-center justify-center space-y-1.5">
              <div className="w-8 h-8 rounded-lg bg-[#191D38]/10 text-[#191D38] flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#0F1833]">+25%</div>
              <div className="text-[11px] font-semibold text-[#64748B]">Customer Retention</div>
            </div>

            {/* Stat 4 */}
            <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-2xs text-center flex flex-col items-center justify-center space-y-1.5">
              <div className="w-8 h-8 rounded-lg bg-[#D97706]/10 text-[#D97706] flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#0F1833]">Save 70%</div>
              <div className="text-[11px] font-semibold text-[#64748B]">Time on Reports</div>
            </div>

            {/* Stat 5 */}
            <div className="col-span-2 sm:col-span-1 bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-2xs text-center flex flex-col items-center justify-center space-y-1.5">
              <div className="w-8 h-8 rounded-lg bg-[#008C45]/10 text-[#008C45] flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="text-base sm:text-lg font-black text-[#0F1833]">Reduce Risks</div>
              <div className="text-[11px] font-semibold text-[#64748B]">Proactively</div>
            </div>
          </div>

          {/* Right Testimonial Card (4 cols) */}
          <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-[#E2E8F0] shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="text-3xl text-[#F18F2C] font-serif leading-none block">“</span>
              <p className="text-xs sm:text-sm font-semibold text-[#475569] leading-relaxed italic">
                MarginPilot AI has transformed our business. We now make data-driven decisions with confidence.
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#E2E8F0]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-[#FCFCFE] relative shrink-0 border border-[#E2E8F0]">
                  <Image
                    src="/images/rajesh-mehta.jpg"
                    alt="Rajesh Mehta"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0F1833] leading-tight">Rajesh Mehta</h4>
                  <p className="text-[10px] text-[#64748B] font-medium">CEO, ABC Manufacturing</p>
                </div>
              </div>

              {/* Pagination Dots */}
              <div className="flex items-center gap-1.5 text-[#E2E8F0]">
                <span className="w-2 h-2 rounded-full bg-[#F18F2C]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#E2E8F0]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#E2E8F0]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: Ready to Transform Your Business? (Pre-Footer CTA)
         ========================================================================= */}
      <section className="py-6 px-6 max-w-7xl mx-auto w-full mb-12">
        <div className="bg-[#191D38] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 border border-[#191D38]">
          {/* Left Decorative 3D Chart Illustration */}
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-[#F18F2C]/30 to-[#F18F2C]/10 border border-[#F18F2C]/20 p-3.5 flex items-end justify-between shrink-0 shadow-inner">
              <div className="w-3.5 bg-[#F18F2C]/50 rounded-t h-[40%]" />
              <div className="w-3.5 bg-[#F18F2C]/70 rounded-t h-[65%]" />
              <div className="w-3.5 bg-[#F18F2C] rounded-t h-[90%] shadow-[0_0_12px_rgba(241,143,44,0.6)]" />
              <div className="w-3.5 bg-[#E17310] rounded-t h-[100%] shadow-[0_0_16px_rgba(225,115,16,0.8)]" />
            </div>

            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xs sm:text-sm text-[#E2E8F0]">
                Join thousands of forward-thinking businesses using MarginPilot AI.
              </p>
            </div>
          </div>

          {/* Right Action Button & Micro-copy */}
          <div className="flex flex-col items-center sm:items-end shrink-0">
            <Link
              href="/register"
              className="px-8 py-3.5 bg-[#F18F2C] hover:bg-[#D17012] text-white font-extrabold text-sm rounded-xl shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
            >
              <span>Start Free Trial</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </Link>
            <span className="text-[11px] text-[#E2E8F0]/80 mt-2 font-medium">
              No credit card required
            </span>
          </div>
        </div>
      </section>

      {/* Footer matching mockup */}
      <MarketingFooter />
    </div>
  );
}
