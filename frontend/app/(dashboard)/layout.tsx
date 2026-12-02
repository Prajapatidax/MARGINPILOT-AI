"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { useAuth } from "@/lib/auth-context";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, token, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !token) {
      router.push("/login");
    }
  }, [isLoading, token, router]);

  if (isLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#FCFCFE]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-[#F18F2C] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-sm font-medium text-[#64748B]">Loading MarginPilot AI...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#FCFCFE] text-[#0F1833] overflow-hidden font-sans selection:bg-[#F18F2C] selection:text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
