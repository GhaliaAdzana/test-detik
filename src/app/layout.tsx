import type { Metadata } from "next";
import { IBM_Plex_Mono, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { CategoryProvider } from "@/components/editorial/CategoryProvider";
import EditorialFooter from "@/components/editorial/EditorialFooter";
import EditorialHeader from "@/components/editorial/EditorialHeader";
import PromoSlot from "@/components/editorial/PromoSlot";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const plex = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "detiknews",
  description: "Portal berita nasional terkini",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${jakarta.variable} ${playfair.variable} ${plex.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-white font-sans text-night-black">
        <CategoryProvider>
          <EditorialHeader />
          <main className="relative flex-1">
            <div className="pointer-events-none absolute inset-0 z-10 hidden min-[1420px]:block">
              <div className="mx-auto flex h-full max-w-[1440px] items-start justify-between px-4 pt-28">
                <div className="pointer-events-auto sticky top-6">
                  <PromoSlot variant="skin" />
                </div>
                <div className="pointer-events-auto sticky top-6">
                  <PromoSlot variant="skin" />
                </div>
              </div>
            </div>
            {children}
          </main>
          <EditorialFooter />
        </CategoryProvider>
      </body>
    </html>
  );
}
