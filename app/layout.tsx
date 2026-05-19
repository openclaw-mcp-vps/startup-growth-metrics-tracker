import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Startup Growth Metrics Tracker — All-in-one startup KPI dashboard and alerts",
  description: "Aggregates key startup metrics from Stripe, Google Analytics, and social media into a unified dashboard with automated email/Slack alerts and milestone celebrations."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="4d961ffb-59e7-44fe-948f-9626f6ebd66c"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
