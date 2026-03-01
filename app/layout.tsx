import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIMANIS - Sistem Manajemen Inventaris",
  description: "Solusi manajemen inventaris yang lebih efisien & terstruktur",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-slate-900 text-white">
        {children}
      </body>
    </html>
  );
}