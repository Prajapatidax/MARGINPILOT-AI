"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, AlertCircle, ArrowLeft, CheckCircle2, Loader2, Sparkles, Send } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function ForgotPasswordPage() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setError(null);
    setIsSubmitting(true);

    try {
      await forgotPassword(email.trim());
      setIsSuccess(true);
      setResendCooldown(60);
      const timer = setInterval(() => {
        setResendCooldown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: any) {
      setError(err.message || "Failed to process request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFCFE] flex items-center justify-center p-4 selection:bg-[#F18F2C] selection:text-white">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-8 space-y-6">
        {/* Brand Logo & Header */}
        <div className="text-center space-y-3">
          <Link href="/" className="inline-flex items-center justify-center transition-opacity hover:opacity-95">
            <img
              src="/logo.png"
              alt="MarginPilot AI"
              className="h-10 sm:h-12 w-auto object-contain mx-auto"
            />
          </Link>
          <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight">
            {isSuccess ? "Check Your Email" : "Forgot Password"}
          </h1>
          <p className="text-xs text-[#64748B] max-w-xs mx-auto">
            {isSuccess
              ? "We've dispatched a password reset link to your registered email address."
              : "Enter your registered email address and we'll send you a secure link to reset your password."}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3.5 bg-[#DC2626]/10 border border-[#DC2626]/30 rounded-xl text-[#DC2626] text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-medium">{error}</p>
              {error.toLowerCase().includes("account not found") && (
                <p className="mt-1 text-[#475569]">
                  New to MarginPilot AI?{" "}
                  <Link href="/register" className="text-[#D17012] hover:text-[#F18F2C] font-semibold underline">
                    Create an account
                  </Link>
                </p>
              )}
            </div>
          </div>
        )}

        {isSuccess ? (
          /* Success Screen */
          <div className="space-y-5">
            <div className="p-4 bg-[#008C45]/10 border border-[#008C45]/30 rounded-xl flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#008C45] shrink-0 mt-0.5" />
              <div className="text-xs text-[#0F1833] space-y-1">
                <p className="font-bold">Reset link sent to:</p>
                <p className="font-mono text-[#008C45] font-semibold break-all">{email}</p>
              </div>
            </div>

            <div className="bg-[#FCFCFE] border border-[#E2E8F0] rounded-xl p-4 text-xs text-[#475569] space-y-2">
              <p className="flex items-center gap-1.5 font-semibold text-[#0F1833]">
                <span>⏱️</span> Link expires in 10 minutes
              </p>
              <p>
                Please check your inbox and click the reset button. If you don&apos;t see the message, be sure to check your spam or junk folder.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting || resendCooldown > 0}
                className="w-full py-2.5 bg-[#FCFCFE] hover:bg-slate-100 border border-[#E2E8F0] text-[#475569] rounded-lg text-xs font-semibold transition flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Resending...</span>
                  </>
                ) : resendCooldown > 0 ? (
                  <span>Resend link in {resendCooldown}s</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Resend reset email</span>
                  </>
                )}
              </button>

              <Link
                href="/login"
                className="w-full py-2.5 bg-[#191D38] hover:bg-[#121528] text-white rounded-lg text-xs font-semibold shadow-sm transition flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Sign In</span>
              </Link>
            </div>
          </div>
        ) : (
          /* Input Form */
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#0F1833] mb-1.5">Registered Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm bg-[#FCFCFE] border border-[#E2E8F0] rounded-lg text-[#0F1833] placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] focus:bg-white transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !email.trim()}
              className="w-full py-2.5 bg-[#191D38] hover:bg-[#121528] text-white rounded-lg text-sm font-semibold shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Checking account & sending link...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Reset Link</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Footer Navigation */}
        <div className="pt-2 text-center border-t border-[#E2E8F0]">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs text-[#64748B] hover:text-[#0F1833] font-medium transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
