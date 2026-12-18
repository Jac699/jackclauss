import "./globals.css";
import type { Metadata, Viewport } from "next";
import Sidebar from "@/components/Sidebar";
import MobileHeader from "@/components/MobileHeader";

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
    <html lang="en">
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
