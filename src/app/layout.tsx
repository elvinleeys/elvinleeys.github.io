import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { profile } from "@/entities/profile";
import { themeInitScript } from "@/shared/lib/themeInit";
import { PageEffects } from "@/shared/ui/PageEffects";
import "./globals.css";

const pretendard = localFont({
  src: "../../public/fonts/PretendardVariable.woff2",
  weight: "45 920",
  variable: "--font-pretendard",
});
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: profile.siteTitle,
  description: profile.hero.intro.join(" "),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  other: { "pofol-verify": "pofol-verify-f0b786ec3e3cc53c" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // data-theme은 아래 스크립트가 화면을 그리기 전에 바꿀 수 있다
    <html
      lang="ko"
      data-theme="dark"
      suppressHydrationWarning
      className={`${pretendard.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans">
        {children}
        <PageEffects />
      </body>
    </html>
  );
}
