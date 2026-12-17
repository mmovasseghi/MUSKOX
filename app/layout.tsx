import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/manrope";
import "@fontsource/lalezar/arabic-400.css";
import "@fontsource-variable/vazirmatn";
import "./globals.css";

export const metadata: Metadata = {
  title: "ماسک آکس | ساختن، آفریدن، رشد",
  description: "روایت محمدسینا موثقی‌نژاد از اولین خط کد تا مدیریت فناوری و توسعهٔ نرم‌افزار در ویکت.",
  icons: { icon: "/mark.webp" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  // Keep the camera and navigation axes stable. Each text block owns its direction.
  return <html lang="fa" dir="rtl"><body dir="ltr">{children}</body></html>;
}
