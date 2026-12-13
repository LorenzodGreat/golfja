import type { Metadata, Viewport } from "next";
import "@fontsource/urbanist/400.css";
import "@fontsource/urbanist/500.css";
import "@fontsource/urbanist/600.css";
import "@fontsource/urbanist/700.css";
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "./globals.css";
import { site } from "@/lib/content";
import { MotionProvider } from "@/components/motion";

export const metadata: Metadata = {
  title: `${site.name} | Book golf in Jamaica`,
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#0e1502" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}
