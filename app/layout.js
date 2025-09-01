import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Raleway } from "next/font/google";
import Head from "next/head";

const font = Raleway({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-raleway",
});

export const metadata = {
  title: {
    template: `%s | DYBON POLYKEM - Premium Tile Adhesives & Construction Solutions`,
    default: "DYBON POLYKEM - Premium Tile Adhesives & Construction Solutions",
  },
  description:
    "DYBON POLYKEM is a leading manufacturer and distributor of high-quality tile adhesives, grouts, and construction chemicals. Headquartered in India, we deliver reliable products and exceptional service to our customers and partners.",
  icons: {
    icon: `/favicon.ico`,
  },
  openGraph: {
    images: `/dybon-hero.webp`,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta
          name="google-site-verification"
          content="Em7XUv6ApEODu2D8GMUkWqQ-CmD4HltkQyYna7JnxyM"
        />
      </head>
      <body
        className={`${font.className} flex min-h-[100dvh] flex-col antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
