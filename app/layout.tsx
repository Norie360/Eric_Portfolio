import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

const logoPath = "/eric-harris-logo.png" as const;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Eric Harris",
  description: "Eric Harris — design, strategy, and creative direction.",
  icons: {
    icon: [{ url: logoPath, type: "image/png" }],
    shortcut: logoPath,
    apple: [{ url: logoPath, type: "image/png" }],
  },
  openGraph: {
    title: "Eric Harris",
    description: "Eric Harris — design, strategy, and creative direction.",
    type: "website",
    siteName: "Eric Harris",
    images: [{ url: logoPath, alt: "Eric Harris" }],
  },
  twitter: {
    card: "summary",
    title: "Eric Harris",
    description: "Eric Harris — design, strategy, and creative direction.",
    images: [logoPath],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
    >
      <body className="min-h-full overflow-x-clip font-sans antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
