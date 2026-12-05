import type { AppProps } from "next/app";
import Head from "next/head";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Navigation from "@/component/Navigation/page";
import Footer from "@/component/Footer/page";
import { CartProvider } from "@/context/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Pages Router replacement for `layout.tsx`:
//  - <html> / <body>  -> pages/_document.tsx
//  - metadata         -> <Head> below
//  - the wrapper      -> this file
export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>MICHO | Everyday Essentials, Thoughtfully Chosen</title>
        <meta
          name="description"
          content="Discover thoughtfully selected products across beauty, fragrances, furniture, and everyday essentials at MICHO."
        />
      </Head>

      {/* same font variables the App Router put on <html> */}
      <style jsx global>{`
        :root {
          --font-geist-sans: ${geistSans.style.fontFamily};
          --font-geist-mono: ${geistMono.style.fontFamily};
        }
      `}</style>

      <div className="min-h-screen flex flex-col">
        <CartProvider>
          <Navigation />

          <main className="flex-1">
            <Component {...pageProps} />
          </main>

          <Footer />
        </CartProvider>
      </div>
    </>
  );
}
