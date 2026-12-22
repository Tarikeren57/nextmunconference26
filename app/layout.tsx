import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nextconference27.com.tr"),
  title: "NEXT CONFERENCE'27",
  description:
    "Model United Nations Conference — January 16–19, 2027 at Haliç Üniversitesi. Organized by 15 Temmuz Şehitleri AİHL.",
  keywords: ["MUN", "Model United Nations", "NEXT CONFERENCE", "Next Conference", "2027"],
  openGraph: {
    title: "NEXT CONFERENCE'27",
    description: "Where the future meets diplomacy. January 16–19, 2027.",
    url: "https://www.nextconference27.com.tr",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
