import type { Metadata } from "next";
import { Archivo, Outfit, Source_Sans_3 } from "next/font/google";
import { Chrome } from "@/components/chrome";
import { jsonLd, studio } from "@/lib/site";
import "./globals.css";

const display = Archivo({ weight: "900", subsets: ["latin"], variable: "--font-display" });
const geo = Outfit({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-geo" });
const face = Source_Sans_3({ weight: ["400", "600", "700"], subsets: ["latin"], variable: "--font-face" });

export const metadata: Metadata = {
  metadataBase: new URL("https://casting-stone.vercel.app"),
  title: "GFRC Studio in Bicholim, Goa | Grc Artisans",
  description:
    "Glass fibre reinforced concrete design, casting, and installation in Bicholim, Goa. Cladding, cornices, screens, columns, and custom elements.",
  icons: { icon: "/grc-artisans-logo.png", apple: "/grc-artisans-logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${geo.variable} ${face.variable}`}>
      <body suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: "document.body.classList.add(location.pathname==='/'?'home':'page')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Chrome />
        {children}
        <footer className="site-footer">
          <span className="brand-mark footer-mark">
            <img src="/grc-artisans-logo.png" alt="" />
          </span>
          <p>&copy; 2026 {studio.name}. All rights reserved. Crafted in Goa.</p>
        </footer>
      </body>
    </html>
  );
}
