import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/manrope";
import "@fontsource/lalezar/arabic-400.css";
import "@fontsource-variable/vazirmatn";
import "./globals.css";

export const metadata: Metadata = {
  title: "MUSKOX — Build · Create · Grow",
  description: "The story of Mohammad Sina Movasseghi Nezhad, from his first line of code to leading technology and software development at Weket.",
  icons: { icon: "/mark.webp" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
