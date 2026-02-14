import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "水晶能量命理 - 八字排盘与水晶推荐",
  description: "根据您的八字命盘，分析五行缺失，推荐专属水晶能量疗愈方案",
  keywords: ["八字", "水晶", "命理", "五行", "能量疗愈", "风水"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
