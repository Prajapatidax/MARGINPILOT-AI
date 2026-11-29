"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building,
  ShieldCheck,
  MessageSquare,
  Sparkles,
  Target,
  Globe2,
  Award,
  Zap,
  ArrowRight,
  Lock,
  BadgeCheck,
  Building2,
  Check,
} from "lucide-react";
import MarketingNavbar from "@/components/layout/MarketingNavbar";
import MarketingFooter from "@/components/layout/MarketingFooter";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    company: "",
    businessType: "retail",
    orderVolume: "25k-100k",
    topic: "sales",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const values = [
    {
      title: "Mathematical Integrity",
      desc: "Every metric, margin calculation, and cohort forecast is 100% verified against real database SQL. Zero hallucination, zero statistical fudging.",
      icon: Target,
      color: "text-[#D17012] bg-[#F18F2C]/10 border-[#F18F2C]/30",
    },
    {
      title: "Zero Public AI Model Training",
      desc: "Your confidential sales records, supplier contracts, and wholesale discounts remain sovereign in isolated database containers. Never used to train public LLMs.",
      icon: Lock,
      color: "text-[#191D38] bg-[#191D38]/10 border-[#191D38]/20",
    },
    {
      title: "Fair Global Price Parity",
      desc: "We reject geographical penalties and arbitrary regional markups. Subscriptions in all 12 currencies are strictly pegged to fair foreign exchange parity.",
      icon: Globe2,
      color: "text-[#008C45] bg-[#008C45]/10 border-[#008C45]/30",
    },
    {
      title: "Engineering Without Compromise",
      desc: "Sub-20ms dashboard queries, high-throughput Polars ingestion workers, and 99.99% high availability backed by contractual financial SLA credits.",
      icon: Zap,
      color: "text-[#D97706] bg-[#D97706]/10 border-[#D97706]/30",
    },
  ];

  const offices = [
    {
      flag: "🇮🇳",
      city: "Gandhinagar, Gujarat, India",
      label: "Global AI Engineering & Product HQ",
      address: "Tower 1, Level 14, Brigade International Financial Centre, GIFT City, Gandhinagar, Gujarat 382355, India",
      phone: "+91 (79) 4920-8000",
    },
    {
      flag: "🇺🇸",
      city: "San Francisco, California, USA",
      label: "Americas Solutions & Commercial Center",
      address: "100 Montgomery St, Suite 1400, San Francisco, CA 94104, United States",
      phone: "+1 (415) 890-4210",
    },
    {
      flag: "🇬🇧",
      city: "London, United Kingdom",
      label: "EMEA Operations & Financial Center",
      address: "25 Bank St, Canary Wharf, London E14 5JP, United Kingdom",
      phone: "+44 (20) 7946-0921",
    },
    {
      flag: "🇸🇬",
      city: "Singapore",
      label: "Asia-Pacific Supply Chain Hub",
      address: "1 Marina Boulevard, #28-00, Singapore 018989",
      phone: "+65 6812-4000",
    },
  ];

  return (
    <div className="min-h-screen bg-[#FCFCFE] text-[#0F1833] font-sans selection:bg-[#F18F2C] selection:text-white flex flex-col">
      <MarketingNavbar />

      {/* Hero Header */}
      <section className="relative pt-16 pb-14 px-6 max-w-7xl mx-auto w-full text-center space-y-6">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-gradient-to-b from-[#F18F2C]/10 via-[#191D38]/5 to-transparent blur-3xl pointer-events-none -z-10" />

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F18F2C]/10 border border-[#F18F2C]/20 text-[#D17012] text-xs font-semibold shadow-xs">
          <Sparkles className="w-3.5 h-3.5 text-[#D17012] animate-pulse" />
          <span>About MarginPilot AI &amp; Enterprise Inquiries</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0F1833] tracking-tight max-w-4xl mx-auto leading-[1.15]">
          Engineering Financial Truth.{" "}
          <span className="bg-gradient-to-r from-[#0F1833] via-[#191D38] to-[#D17012] bg-clip-text text-transparent">
            Empowering Growth.
          </span>
        </h1>

        <p className="text-base sm:text-lg text-[#475569] max-w-2xl mx-auto leading-relaxed">
          MarginPilot AI bridges messy multi-channel transactional data with deep neural forecasting, verified SQL RAG,
          and automated profit optimization. Learn about our founding story or connect directly with our engineering architects.
        </p>

        {/* Quick Jump Pills */}
        <div className="pt-2 flex items-center justify-center gap-2 flex-wrap text-xs font-bold">
          <a
            href="#mission"
            className="px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#FCFCFE] transition shadow-xs"
          >
            Our Mission &amp; Impact
          </a>
          <a
            href="#offices"
            className="px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#FCFCFE] transition shadow-xs"
          >
            Global Headquarters
          </a>
          <a
            href="#contact-form"
            className="px-4 py-2 rounded-xl bg-[#191D38] text-white hover:bg-[#121528] transition shadow-xs flex items-center gap-1.5"
          >
            <span>Inquiry Form</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* OUR MISSION & FOUNDING STORY */}
      {/* ========================================================================= */}
      <section id="mission" className="py-16 px-6 max-w-7xl mx-auto w-full border-t border-[#E2E8F0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F18F2C]/10 border border-[#F18F2C]/20 text-[#D17012] text-xs font-bold uppercase tracking-wider">
              <Target className="w-3.5 h-3.5" />
              <span>Our Foundational Mission</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-[#0F1833] tracking-tight leading-tight">
              Why We Built MarginPilot AI
            </h2>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Every day, growing retailers, manufacturers, and wholesale distributors lose between 2% and 6% of their revenue
              to silent margin leakage: unbilled logistics freight, promotion cannibalization, inaccurate demand forecasts,
              and expensive deadstock carrying costs.
            </p>

            <p className="text-sm text-[#475569] leading-relaxed">
              Traditional ERP systems are rigid accounting records, while generic generative AI chatbots hallucinate numbers
              and lack access to mathematical truth. We created MarginPilot AI to combine verified SQL database execution
              with deep learning neural networks — giving CFOs and operations leaders instant clarity and guaranteed ROI.
            </p>

            {/* Impact Metric Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
                <span className="text-2xl font-black text-[#D17012] block">$18M+</span>
                <span className="text-[11px] font-bold text-[#475569] block mt-0.5">Margin Leakage Prevented</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
                <span className="text-2xl font-black text-[#008C45] block">12</span>
                <span className="text-[11px] font-bold text-[#475569] block mt-0.5">Global Currencies Supported</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
                <span className="text-2xl font-black text-[#191D38] block">100%</span>
                <span className="text-[11px] font-bold text-[#475569] block mt-0.5">SQL Grounded Verification</span>
              </div>
            </div>
          </div>

          {/* Right Image Feature */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden border border-[#E2E8F0] shadow-xl bg-[#0F1833] relative">
              <img
                src="/images/office-gift-city.jpg"
                alt="MarginPilot AI Engineering Center at GIFT City"
                className="w-full h-80 sm:h-96 object-cover opacity-60"
              />

              {/* Glassmorphic Overlay Badge */}
              <div className="absolute inset-4 sm:inset-6 flex flex-col justify-end bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent rounded-2xl p-6 text-white space-y-2">
                <span className="px-2.5 py-1 rounded-full bg-[#F18F2C] text-white text-[10px] font-bold uppercase tracking-wider self-start">
                  Global Engineering Hub
                </span>
                <h3 className="text-xl font-bold text-white">GIFT City Financial Tech Center</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Engineered in India&apos;s premier international financial tech hub with high-availability multi-region cloud clusters worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* OUR CORE VALUES */}
      {/* ========================================================================= */}
      <section className="py-16 px-6 max-w-7xl mx-auto w-full border-t border-[#E2E8F0]">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F18F2C]/10 text-[#D17012] border border-[#F18F2C]/20 text-xs font-semibold">
            <Award className="w-3.5 h-3.5 text-[#D17012]" />
            <span>Guiding Principles</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F1833] tracking-tight">
            The Principles Behind Our Technology
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] max-w-2xl mx-auto">
            We hold ourselves to rigorous engineering standards so your leadership team can trust every insight with absolute confidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-[#E2E8F0] shadow-xs hover:shadow-md hover:-translate-y-1 transition-all space-y-3"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${val.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-[#0F1833] tracking-tight">{val.title}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* GLOBAL HEADQUARTERS & HUBS */}
      {/* ========================================================================= */}
      <section id="offices" className="py-16 px-6 max-w-7xl mx-auto w-full border-t border-[#E2E8F0]">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F18F2C]/10 text-[#D17012] border border-[#F18F2C]/20 text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5 text-[#D17012]" />
            <span>Worldwide Presence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F1833] tracking-tight">
            Our Global Office Locations
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] max-w-2xl mx-auto">
            Local development, customer engineering, and compliance offices serving clients across 4 continents.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offices.map((office, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#E2E8F0] shadow-xs space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{office.flag}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#D17012] bg-[#F18F2C]/10 px-2 py-0.5 rounded-md">
                    {office.label.split(" ")[0]} Hub
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#0F1833]">{office.city}</h3>
                <p className="text-xs text-[#475569] leading-relaxed">{office.address}</p>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] text-xs font-semibold text-[#475569] flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D17012] shrink-0" />
                <span>{office.phone}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CONTACT FORM & DIRECT CHANNELS */}
      {/* ========================================================================= */}
      <section id="contact-form" className="py-16 px-6 max-w-7xl mx-auto w-full border-t border-[#E2E8F0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-[#E2E8F0] shadow-sm space-y-6">
            <div className="space-y-1 pb-2 border-b border-[#E2E8F0]">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F18F2C]/10 text-[#D17012] text-xs font-bold mb-2">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Enterprise Solutions Inquiries</span>
              </div>
              <h2 className="text-2xl font-black text-[#0F1833] tracking-tight">Connect with Our Architects</h2>
              <p className="text-xs text-[#475569] leading-relaxed">
                Have questions about custom ERP integrations (SAP, Oracle, NetSuite), high-volume machine learning pipelines,
                or Enterprise SLAs? We respond within 2 hours.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-[#008C45]/10 border border-[#008C45]/30 text-[#008C45] space-y-3 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#008C45] mx-auto" />
                <h3 className="text-lg font-bold text-[#0F1833]">Inquiry Received Successfully</h3>
                <p className="text-xs text-[#475569] max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. We have assigned a Principal Data Architect to your inquiry and will follow up at <strong>{formData.email}</strong> with technical documentation and scheduling options.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2 rounded-xl bg-[#191D38] text-white font-bold text-xs hover:bg-[#121528] transition"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0F1833]">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full p-3 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0F1833]">Work Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0F1833]">Company Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Acme Global Corporation"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full p-3 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0F1833]">Business Model *</label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      className="w-full p-3 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                    >
                      <option value="retail">Retail &amp; POS Commerce</option>
                      <option value="manufacturing">Discrete or Process Manufacturing</option>
                      <option value="wholesale">Wholesale &amp; B2B Distribution</option>
                      <option value="distribution">Multi-Warehouse Logistics</option>
                      <option value="hybrid">Hybrid / Multi-Entity Group</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0F1833]">Monthly Order Lines Volume *</label>
                    <select
                      value={formData.orderVolume}
                      onChange={(e) => setFormData({ ...formData, orderVolume: e.target.value })}
                      className="w-full p-3 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                    >
                      <option value="under-25k">Under 25,000 order lines / mo</option>
                      <option value="25k-100k">25,000 - 100,000 order lines / mo</option>
                      <option value="100k-500k">100,000 - 500,000 order lines / mo</option>
                      <option value="500k-plus">500,000+ order lines (Enterprise Tier)</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-[#0F1833]">Topic of Interest *</label>
                    <select
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full p-3 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                    >
                      <option value="sales">Enterprise Plan &amp; Volume Licensing</option>
                      <option value="erp">Custom ERP / WMS Data Connectors</option>
                      <option value="ml">Custom ML Model Training &amp; Forecasting</option>
                      <option value="security">SOC 2 / HIPAA Security Review</option>
                      <option value="partnership">System Integrator / Reseller Partnership</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-[#0F1833]">How can we assist you? *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your current transactional volume, ERP/WMS stack, or specific ML demand forecasting objectives..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3 rounded-xl border border-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] bg-[#FCFCFE] text-[#0F1833]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#191D38] hover:bg-[#121528] text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group"
                >
                  <span>Submit Inquiry to Principal Architect</span>
                  <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>

                <p className="text-[11px] text-[#64748B] text-center">
                  Protected by 256-bit encryption. Strict NDA guaranteed under our Privacy Policy.
                </p>
              </form>
            )}
          </div>

          {/* Right: Direct Channels & SLA Escalations */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E2E8F0] shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-[#0F1833] uppercase tracking-wider flex items-center gap-2">
                <Building className="w-4 h-4 text-[#D17012]" />
                <span>Direct Executive Channels</span>
              </h3>
              <ul className="space-y-3 text-xs text-[#475569]">
                <li className="flex items-start gap-3 p-3.5 bg-[#FCFCFE] rounded-2xl border border-[#E2E8F0]">
                  <Mail className="w-4 h-4 text-[#D17012] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#0F1833] block">Enterprise Sales &amp; Quotes</span>
                    <a href="mailto:sales@marginpilot.ai" className="text-[#D17012] font-semibold hover:underline">
                      sales@marginpilot.ai
                    </a>
                    <span className="text-[11px] text-[#64748B] block mt-0.5">Average response &lt; 2 hours</span>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3.5 bg-[#FCFCFE] rounded-2xl border border-[#E2E8F0]">
                  <Clock className="w-4 h-4 text-[#008C45] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#0F1833] block">Technical Support (24/7/365)</span>
                    <a href="mailto:support@marginpilot.ai" className="text-[#D17012] font-semibold hover:underline">
                      support@marginpilot.ai
                    </a>
                    <span className="text-[11px] text-[#64748B] block mt-0.5">P1 Critical Incident SLA &lt; 1 hour</span>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3.5 bg-[#FCFCFE] rounded-2xl border border-[#E2E8F0]">
                  <ShieldCheck className="w-4 h-4 text-[#191D38] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#0F1833] block">Security, DPA &amp; Compliance</span>
                    <a href="mailto:security@marginpilot.ai" className="text-[#D17012] font-semibold hover:underline">
                      security@marginpilot.ai
                    </a>
                    <span className="text-[11px] text-[#64748B] block mt-0.5">SOC 2 Type II audit report requests</span>
                  </div>
                </li>

                <li className="flex items-start gap-3 p-3.5 bg-[#FCFCFE] rounded-2xl border border-[#E2E8F0]">
                  <Globe2 className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#0F1833] block">Media &amp; Academic Partnerships</span>
                    <a href="mailto:press@marginpilot.ai" className="text-[#D17012] font-semibold hover:underline">
                      press@marginpilot.ai
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Trust Badges */}
            <div className="bg-[#0F1833] text-white p-6 sm:p-8 rounded-3xl space-y-4 shadow-md border border-white/10">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-[#008C45]" />
                <span>Enterprise Assurances &amp; Guarantees</span>
              </h4>
              <div className="space-y-2.5 text-xs text-slate-300">
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#008C45] shrink-0 mt-0.5" />
                  <span><strong>30-Day Money-Back Guarantee:</strong> 100% refund processed within 15 business days if ROI is not verified.</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#008C45] shrink-0 mt-0.5" />
                  <span><strong>Zero AI Training:</strong> Your private financial ledger is never used to train public LLM models.</span>
                </div>
                <div className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#008C45] shrink-0 mt-0.5" />
                  <span><strong>99.99% Uptime SLA:</strong> Monitored live across 8 global edge points of presence.</span>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href="/refund"
                  className="text-xs text-[#F18F2C] hover:text-white font-bold underline underline-offset-2 flex items-center gap-1"
                >
                  <span>Review Transparent Refund Policy</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
