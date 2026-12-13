import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight, Saira } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { MobileTabBar } from "@/components/layout/MobileTabBar";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Loader } from "@/components/layout/Loader";

// Type system: Inter Tight for headings and figures, Inter for everything else.
// One family keeps the site calm and professional; weight and size do the work.
const display = Inter_Tight({ variable: "--font-display-face", subsets: ["latin"], display: "swap" });
const sans = Inter({ variable: "--font-sans-face", subsets: ["latin"], axes: ["opsz"], display: "swap" });
// Saira (wide, squared) matches the lettering of the Marami logo; used only for the footer wordmark.
const logo = Saira({ variable: "--font-logo-face", subsets: ["latin"], axes: ["wdth"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://marami.biz"),
  title: {
    default: "Marami Infotech | Realex-ERP — Real Estate ERP Software, Hyderabad",
    template: "%s | Marami Infotech",
  },
  description:
    "Realex-ERP runs plot sales, associates and commissions, digital layouts, CRM, accounts, payroll and mobile apps for real estate companies. Built in Hyderabad, trusted by 500+ developers since 1992.",
  keywords: [
    "real estate ERP",
    "real estate software Hyderabad",
    "open plot sales software",
    "Realex ERP",
    "real estate CRM",
    "associate commission software",
    "digital venture layout",
    "Marami Infotech",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://marami.biz",
    siteName: "Marami Infotech Limited",
    title: "Realex-ERP by Marami — Real estate, in real time.",
    description:
      "The operating system for real estate companies. Plot sales, associates, collections, accounts and approvals in one platform.",
    images: [{ url: "/founder/founder-award.jpg", width: 425, height: 670, alt: "Marami Infotech at ET Excellence Telangana 2026" }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", site: "@MaramiMil" },
  appleWebApp: { capable: true, title: "Marami", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#031318",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${display.variable} ${sans.variable} ${logo.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh">
        <Script id="intro-seen" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem('m-seen')){document.documentElement.setAttribute('data-seen','')}else{sessionStorage.setItem('m-seen','1')}}catch(e){}`}
        </Script>
        <Loader />
        <SmoothScroll />
        <ScrollProgress />
        <Header />
        {children}
        <MobileTabBar />
        <WhatsAppFab />
      </body>
    </html>
  );
}
