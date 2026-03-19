import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "digest.ai — AI Design Trends",
  description: "A curated digest of AI product design trends from Reddit, Hacker News, and Product Hunt.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
