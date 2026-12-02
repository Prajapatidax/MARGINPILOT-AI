import type { Metadata } from "next";
import { AuthProvider } from "@/lib/auth-context";
import CookieBanner from "@/components/layout/CookieBanner";
import "./globals.css";

export const metadata: Metadata = {
  title: "MarginPilot AI — Enterprise AI Business Intelligence & Decision Automation",
  description:
    "Intelligent operating system converting actual business data into predictive insights, demand forecasts, and optimized decisions for Retail, Manufacturing, Wholesale, and Distribution.",
  icons: {
    icon: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#FCFCFE] text-[#0F1833] selection:bg-[#F18F2C] selection:text-white">
        <AuthProvider>
          {children}
          <CookieBanner />
        </AuthProvider>
      </body>
    </html>
  );
}
