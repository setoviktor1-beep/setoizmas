import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Setoizmas — Ramybės ir Sąmoningo Pofigizmo Religija",
  description: "Oficiali Setoizmo religijos svetainė. Filosofija, dėsniai, ritualai ir kelias į Pirmapradę Ramybę. Est. MMXXV.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="lt">
      <body>{children}</body>
    </html>
  );
}
