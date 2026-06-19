import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FindMeThis — Physical Search Marketplace",
  description:
    "Post a request. Get results. Real humans locate real items for you — in your city, right now. The on-demand physical search marketplace.",
  keywords: ["physical search", "item finder", "local marketplace", "bounty", "finder marketplace"],
  openGraph: {
    title: "FindMeThis — Physical Search Marketplace",
    description: "Post a request. Get results. Real humans locate real items for you — in your city, right now.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
