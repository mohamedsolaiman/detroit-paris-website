import type { Metadata } from "next";
import { Barlow } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Detroit | AI Production House in Paris for Luxury Brands",
  description: "Detroit is an AI production house in Paris crafting visual culture for luxury brands. Detroit produces images, films and campaigns.",
  keywords: ["Detroit", "AI Production", "Paris", "Luxury Brands", "Creative Agency", "Visual Culture"],
  authors: [{ name: "Detroit Paris" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Detroit | AI Production House in Paris for Luxury Brands",
    description: "Detroit is an AI production house in Paris crafting visual culture for luxury brands. Detroit produces images, films and campaigns.",
    url: "https://detroit.paris",
    siteName: "Detroit Paris",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Detroit | AI Production House in Paris for Luxury Brands",
    description: "Detroit is an AI production house in Paris crafting visual culture for luxury brands. Detroit produces images, films and campaigns.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${barlow.variable} font-sans antialiased bg-white text-[#0B0B0B]`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
