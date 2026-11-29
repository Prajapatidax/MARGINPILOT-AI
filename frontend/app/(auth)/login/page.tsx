"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, AlertCircle, ArrowRight, Building2, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!agreeTerms) {
      setError("Please agree to the Terms & Conditions and Privacy Policy to continue.");
      return;
    }

    setIsSubmitting(true);

    try {
      await login(email, password, undefined, true);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to sign in. Please verify your email and password.");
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
          <div>
            <h1 className="text-2xl font-bold text-[#0F1833] tracking-tight">Welcome Back</h1>
            <p className="text-xs text-[#64748B] mt-0.5">Sign in to your account</p>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-[#DC2626]/10 border border-[#DC2626]/30 rounded-xl text-[#DC2626] text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#0F1833] mb-1.5">Email Address</label>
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

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-[#0F1833]">Password</label>
              <Link href="/forgot-password" className="text-xs text-[#D17012] hover:text-[#F18F2C] font-medium">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-10 py-2 text-sm bg-[#FCFCFE] border border-[#E2E8F0] rounded-lg text-[#0F1833] placeholder-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#F18F2C] focus:bg-white transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F1833] focus:outline-none transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me & Terms Agreement Bar */}
          <div className="space-y-3 pt-0.5">
            <div className="flex items-center">
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-[#E2E8F0] accent-[#F18F2C] focus:ring-[#F18F2C] cursor-pointer"
              />
              <label htmlFor="remember-me" className="ml-2 block text-xs text-[#475569] select-none cursor-pointer">
                Remember me
              </label>
            </div>

            {/* Click bar to agree to Terms & Conditions and Privacy Policy */}
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FCFCFE] border border-[#E2E8F0] hover:bg-[#F18F2C]/5 transition-colors">
              <input
                id="agree-terms"
                type="checkbox"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[#E2E8F0] accent-[#F18F2C] focus:ring-[#F18F2C] cursor-pointer shrink-0"
              />
              <label htmlFor="agree-terms" className="text-xs text-[#475569] select-none leading-relaxed cursor-pointer">
                I agree to the{" "}
                <Link
                  href="/terms"
                  target="_blank"
                  className="text-[#D17012] hover:text-[#F18F2C] font-semibold underline underline-offset-2"
                >
                  Terms &amp; Conditions
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  target="_blank"
                  className="text-[#D17012] hover:text-[#F18F2C] font-semibold underline underline-offset-2"
                >
                  Privacy Policy
                </Link>
                .
              </label>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2.5 bg-[#191D38] hover:bg-[#121528] text-white rounded-lg text-sm font-semibold shadow-xs transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-xs text-[#64748B]">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-[#D17012] hover:text-[#F18F2C] font-semibold">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
