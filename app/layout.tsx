import "./globals.css";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Sidebar from "@/components/Sidebar";
import MobileHeader from "@/components/MobileHeader";

// Zen Old Mincho (SIL Open Font License), served from this site
const zen = localFont({
  src: "./fonts/zen-old-mincho-latin-400-normal.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-zen",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.jackclauss.com"),
  title: { default: "Jack Clauss", template: "%s — Jack Clauss" },
  description: "Selected work and contact",
  openGraph: {
    title: "Jack Clauss",
    description: "Selected work and contact",
    url: "/",
    siteName: "Jack Clauss",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={zen.variable}>
      <body suppressHydrationWarning>
        <MobileHeader />
        <div className="shell">
          <Sidebar />
          <main className="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
