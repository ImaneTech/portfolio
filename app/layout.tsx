import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/lib/app-context";
import Starfield from "@/components/Starfield";
import NebulaGlow from "@/components/NebulaGlow";
import HudFrame from "@/components/HudFrame";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-mono",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Imane Zouine — Cybersecurity Engineering Student",
  description:
    "Portfolio of Imane Zouine, cybersecurity engineering student at ENSAJ — web security, penetration testing, secure development.",
};

// Runs before paint to avoid a flash of the wrong theme
const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem('theme');
    document.documentElement.dataset.theme = saved || 'dark';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${mono.variable} ${sans.variable}`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans antialiased">
        <NebulaGlow />
        <Starfield />
        <div className="crt-overlay" aria-hidden="true" />
        <HudFrame />
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
