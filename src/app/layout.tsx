import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeoStudent — Neobrutalism Profile Generator",
  description: "Create stunning student profiles with a bold neobrutalism design.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        {/* Top accent bar — blue */}
        <div className="fixed top-0 left-0 right-0 z-50 h-2 bg-neo-blue border-b-[3px] border-neo-blue-light" />

        <div className="pt-5">{children}</div>
      </body>
    </html>
  );
}
