import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Cart from "@/components/Cart";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Acessórios — Chevrolet Spark EUV",
  description:
    "Catálogo de acessórios originais e complementares para o Chevrolet Spark EUV. Veja preços, descrições e códigos de referência.",
  openGraph: {
    title: "Acessórios — Chevrolet Spark EUV",
    description: "Catálogo de acessórios para o Spark EUV com preços da concessionária.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="bg-white text-gray-900 font-sans">
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <Cart />
        </CartProvider>
      </body>
    </html>
  );
}
