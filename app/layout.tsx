import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Miski | Cocina Creativa Verona",
  description: "Ristorante luxury di cucina fusion a Verona. Un'esperienza unica sulle Torricelle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${montserrat.variable} antialiased bg-[#0a0a0a] text-gray-200 selection:bg-[#d4af37] selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
