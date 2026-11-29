"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  LayoutDashboard,
  TrendingUp,
  Activity,
  Play,
  ShoppingCart,
  Factory,
  Boxes,
  Truck,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";

interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  isStatus?: boolean;
  children?: { label: string; href: string; desc: string; icon: any }[];
}

export default function MarketingNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useAuth();

  const navLinks: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/features" },
    {
      label: "Industries",
      href: "/industries",
      hasDropdown: true,
      children: [
        {
          label: "Retail & POS",
          href: "/industries#retail",
          desc: "Inventory velocity & margin tracking",
          icon: ShoppingCart,
        },
        {
          label: "Manufacturing",
          href: "/industries#manufacturing",
          desc: "Production schedule & BOM optimization",
          icon: Factory,
        },
        {
          label: "Wholesale & Bulk",
          href: "/industries#wholesale",
          desc: "Bulk order pricing & tier profitability",
          icon: Boxes,
        },
        {
          label: "Distribution & Logistics",
          href: "/industries#distribution",
          desc: "Fleet routes, buffers & supply lead-times",
          icon: Truck,
        },
      ],
    },
    { label: "Pricing", href: "/pricing" },
    { label: "Status", href: "/status", isStatus: true },
    { label: "About", href: "/contact" },
  ];

  return (
    <header className="h-20 border-b border-[#E2E8F0] sticky top-0 bg-white/95 backdrop-blur-md z-50 select-none">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Brand Logo matching official branding */}
        <Link href="/" className="flex items-center gap-2 group shrink-0 transition-opacity hover:opacity-95">
          <img
            src="/logo.png"
            alt="MarginPilot AI - From Business Data to Better Decisions"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));

            if (link.hasDropdown) {
              return (
                <div
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => setIndustriesOpen(true)}
                  onMouseLeave={() => setIndustriesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`relative flex items-center gap-1 transition-colors py-2 ${
                      isActive
                        ? "text-[#F18F2C] font-bold"
                        : "text-[#475569] hover:text-[#F18F2C]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 text-[#64748B] group-hover:text-[#F18F2C] group-hover:rotate-180 transition-transform duration-200" />
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F18F2C] rounded-full" />
                    )}
                  </Link>

                  {/* Dropdown Menu */}
                  {industriesOpen && (
                    <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="px-3 py-1.5 text-[10px] font-bold text-[#64748B] uppercase tracking-wider">
                        Tailored Industry Solutions
                      </div>
                      <div className="space-y-1">
                        {link.children?.map((child) => {
                          const Icon = child.icon;
                          return (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={() => setIndustriesOpen(false)}
                              className="p-2.5 rounded-xl hover:bg-[#FCFCFE] transition flex items-start gap-2.5 group/item"
                            >
                              <div className="w-7 h-7 rounded-lg bg-[#F18F2C]/10 text-[#D17012] flex items-center justify-center shrink-0 mt-0.5 group-hover/item:bg-[#191D38] group-hover/item:text-[#F18F2C] transition-colors">
                                <Icon className="w-3.5 h-3.5" />
                              </div>
                              <div>
                                <span className="font-bold text-[#0F1833] block text-xs group-hover/item:text-[#F18F2C] transition-colors">
                                  {child.label}
                                </span>
                                <span className="text-[10px] text-[#64748B] font-normal block leading-tight">
                                  {child.desc}
                                </span>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`relative flex items-center gap-1.5 transition-colors py-2 ${
                  isActive
                    ? "text-[#F18F2C] font-bold"
                    : "text-[#475569] hover:text-[#F18F2C]"
                }`}
              >
                {/* Live green pulse for the Status link */}
                {link.isStatus && (
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#008C45]"></span>
                  </span>
                )}
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F18F2C] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <Link
              href="/dashboard"
              className="px-5 py-2 text-xs font-bold text-white bg-[#191D38] hover:bg-[#121528] rounded-lg shadow-sm transition-all hover:shadow flex items-center gap-2"
            >
              <LayoutDashboard className="w-3.5 h-3.5 text-[#F18F2C]" />
              <span>Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 text-xs font-bold text-[#475569] hover:text-[#0F1833] border border-[#E2E8F0] hover:bg-[#FCFCFE] hover:border-[#F18F2C]/40 rounded-lg transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 text-xs font-bold text-white bg-[#191D38] hover:bg-[#121528] rounded-lg shadow-sm transition-all hover:shadow flex items-center gap-1.5"
              >
                <span>Start Free Trial</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-[#475569] hover:text-[#0F1833] focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[#E2E8F0] bg-white px-6 py-5 shadow-xl space-y-4">
          <nav className="flex flex-col space-y-2 text-xs font-medium">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <div key={link.label} className="space-y-1">
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2 px-3 rounded-lg flex items-center justify-between transition-colors ${
                      isActive ? "bg-[#F18F2C]/10 text-[#D17012] font-bold" : "text-[#475569] hover:bg-[#FCFCFE] hover:text-[#F18F2C]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {link.isStatus && (
                        <span className="w-2 h-2 rounded-full bg-[#008C45] animate-pulse" />
                      )}
                      <span>{link.label}</span>
                    </div>
                    {link.hasDropdown && <ChevronDown className="w-3.5 h-3.5 text-[#64748B]" />}
                  </Link>

                  {/* Mobile Industry Sublinks */}
                  {link.hasDropdown && (
                    <div className="pl-6 space-y-1 py-1 border-l-2 border-[#E2E8F0] ml-3">
                      {link.children?.map((child) => (
                        <Link
                          key={child.label}
                          href={child.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block py-1.5 px-2 text-[11px] text-[#475569] hover:text-[#F18F2C] transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
            {user ? (
              <Link
                href="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-xs font-bold text-white bg-[#191D38] hover:bg-[#121528] rounded-lg flex items-center justify-center gap-2 shadow"
              >
                <LayoutDashboard className="w-4 h-4 text-[#F18F2C]" />
                <span>Go to Dashboard</span>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 text-xs font-bold text-[#475569] hover:text-[#0F1833] border border-[#E2E8F0] rounded-lg hover:bg-[#FCFCFE] transition"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2 text-xs font-bold text-white bg-[#191D38] hover:bg-[#121528] rounded-lg shadow transition"
                >
                  Start Free Trial
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
