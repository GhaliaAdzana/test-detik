import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Framebar from "@/components/layout/Framebar";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import LivePopup from "@/components/news/LivePopup";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "detiknews",
  description: "Berita terkini hari ini",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${montserrat.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-black-lighter-1">
        <Framebar />
        <SiteHeader />
        {children}
        <SiteFooter />
        <LivePopup />
      </body>
    </html>
  );
}
