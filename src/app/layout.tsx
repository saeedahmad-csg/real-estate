import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elite Homes | Ultra-Luxury Real Estate & Private Estates",
  description: "Discover the world's most prestigious luxury properties. Experience bespoke concierge real estate consulting, premium private villas, and elite waterfront penthouses with Elite Homes.",
  keywords: ["Luxury Real Estate", "Elite Homes", "Premium Villas", "Mansions", "Penthouses", "Exclusive Estates", "Monaco Properties", "Beverly Hills Real Estate"],
  authors: [{ name: "Elite Homes Group" }],
  openGraph: {
    title: "Elite Homes | Ultra-Luxury Real Estate & Private Estates",
    description: "Curated collection of the finest ultra-premium estates globally.",
    type: "website",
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
      className={`${playfair.variable} ${montserrat.variable} h-full scroll-smooth antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0A0A0A] text-white font-sans selection:bg-[#D4AF37]/30 selection:text-[#D4AF37]">
        {children}
      </body>
    </html>
  );
}
