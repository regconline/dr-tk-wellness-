import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Providers from "@/components/Providers";
import JsonLd from "@/components/JsonLd";
import { site } from "@/lib/site";
import { practiceSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | GP in Villieria & Vlakfontein, Pretoria`, template: `%s | ${site.name}` },
  description:
    "Dr TK Tshwane – Wellness Hub: general practice in Villieria and Vlakfontein, Pretoria. Online and walk-in consultations, screening, chronic care, minor procedures, medical certificates and referrals.",
  keywords: ["GP Pretoria", "doctor Villieria", "doctor Vlakfontein", "Dr TK Tshwane", "Wellness Hub", "walk-in doctor Pretoria", "online doctor consultation"],
  applicationName: site.name,
  openGraph: { siteName: site.name, locale: "en_ZA", type: "website", images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = { themeColor: "#1F4FA0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-white">
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Providers>
        <JsonLd data={practiceSchema()} />
      </body>
    </html>
  );
}
