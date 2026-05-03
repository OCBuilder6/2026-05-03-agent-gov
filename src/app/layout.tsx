import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AgentGov — The control plane for your AI agent fleet",
  description:
    "Stop flying blind. AgentGov gives CTOs and AI Platform teams real-time visibility into every agent action, policy violation, and compliance event across their entire AI fleet.",
  keywords: ["AI governance", "agent monitoring", "AI compliance", "enterprise AI", "agent fleet"],
  openGraph: {
    title: "AgentGov — The control plane for your AI agent fleet",
    description:
      "Real-time monitoring, policy enforcement, and audit trails for every AI agent in your organization.",
    type: "website",
    url: "https://2026-05-03-agent-gov.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
