import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DevIndicatorRemover } from "@/components/dev-indicator-remover";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lily AI - Your Intelligent Assistant",
  description: "Lily is your intelligent AI assistant with personality & heart. Powered by GPT-4o with adaptive learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <style dangerouslySetInnerHTML={{
          __html: `
            #devtools-indicator,
            [data-nextjs-toast],
            [data-nextjs-dev-tools-button],
            [data-next-badge],
            [data-next-badge-root],
            [data-next-mark],
            #next-logo,
            [aria-label="Open Next.js Dev Tools"],
            .nextjs-toast {
              display: none !important;
              opacity: 0 !important;
              visibility: hidden !important;
              pointer-events: none !important;
              width: 0 !important;
              height: 0 !important;
              position: absolute !important;
              left: -9999px !important;
            }
          `
        }} />
      </head>
      <body className={inter.className}>
        <DevIndicatorRemover />
        {children}
      </body>
    </html>
  );
}
