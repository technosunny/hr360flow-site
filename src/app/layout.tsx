import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { themeBootScript } from "@/components/ThemeSwitch";
import { SITE } from "@/lib/site";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const description =
  "Selfie + GPS attendance, leave, shift rosters, payslips and approvals for Indian teams. One HR portal and one employee app. 14-day free trial.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "HR360Flow — Attendance & HR for Indian teams", template: "%s · HR360Flow" },
  description,
  authors: [{ name: SITE.company }],
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }] },
  openGraph: {
    type: "website",
    siteName: "HR360Flow",
    title: "HR360Flow — Attendance & HR for Indian teams",
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export const viewport: Viewport = { themeColor: "#06081a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-theme="light" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
