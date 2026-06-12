import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap"
});

const siteUrl = "https://stephsglowingcleans.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Steph's Glowing Cleans | Brisbane Cleaning Services",
    template: "%s | Steph's Glowing Cleans"
  },
  description:
    "Premium residential and commercial cleaning services in Brisbane. Request a free quote from Steph's Glowing Cleans today.",
  keywords: [
    "Brisbane Cleaning Services",
    "Residential Cleaning Brisbane",
    "Commercial Cleaning Brisbane",
    "House Cleaning Brisbane",
    "Professional Cleaners Brisbane"
  ],
  openGraph: {
    title: "Steph's Glowing Cleans",
    description:
      "Luxury, reliable residential and commercial cleaning services across Brisbane.",
    url: siteUrl,
    siteName: "Steph's Glowing Cleans",
    locale: "en_AU",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Steph's Glowing Cleans",
    description:
      "Premium residential and commercial cleaning services across Brisbane."
  },
  alternates: {
    canonical: siteUrl
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
