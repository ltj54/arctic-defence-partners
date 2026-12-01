import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import "./site.css";

const inter = localFont({
  src: "./fonts/inter.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Arctic Defence Partners | Forhåndsvisning",
  description: "Arctic Defence Partners kobler næringsliv, industri, teknologi og kompetanse med forsvarssektorens behov.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="nb" className={inter.variable}><body>{children}</body></html>;
}
