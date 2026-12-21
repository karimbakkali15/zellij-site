import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

/** Canonical production URL (Vercel project domain). */
const siteUrl = "https://zellij-app.vercel.app";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "600", "700", "800"],
});

const description =
  "Zellij is an AI money assistant for the UK. Connect your bank accounts and ask anything about your spending, bills, budgets and net worth.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Zellij: AI money assistant",
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/app-icon.png", apple: "/app-icon.png" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "Zellij",
    title: "Zellij: Ask your money anything",
    description,
    images: [{ url: "/appstore/1-ask.png", width: 1320, height: 2868, alt: "Zellij: Ask your money anything" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zellij: Ask your money anything",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0D1A33",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={sora.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
