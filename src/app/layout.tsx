import type { Metadata, Viewport } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Averia_Libre, Manrope } from "next/font/google";
import { Footer } from "@/components/layout/Footer/Footer";
import { Header } from "@/components/layout/Header/Header";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const averia = Averia_Libre({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-averia",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Emergence",
    template: "%s — Emergence",
  },
  description:
    "Emergence — pièces textiles artisanales, sérigraphiées à la main. Une marque éthique inspirée de la libellule.",
};

export const viewport: Viewport = {
  themeColor: "#00614f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="fr" className={`${averia.variable} ${manrope.variable}`}>
        <body>
          <a className="skip-link" href="#main">
            Aller au contenu
          </a>
          <CartProvider>
            <Header />
            <main id="main" className="main">
              {children}
            </main>
            <Footer />
          </CartProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
