import type { Metadata } from "next";
import { Martel, Martel_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const martelSans = Martel_Sans({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-martel-sans",
});

const martel = Martel({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-martel",
});

export const metadata: Metadata = {
  title: "Noir",
  description: "Local Premium Barbershop",
    icons: {
    icon: "/brand-identity.png",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${martelSans.variable} ${martel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header branding="/brand-logo.png" />
        {children}
        <Footer branding="/brand-logo.png" />
      </body>
    </html>
  );
}