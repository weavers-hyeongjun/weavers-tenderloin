import type { Metadata, Viewport } from "next";
import { Jua, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

// 한글 폰트는 subset 지정 대신 preload 를 끕니다.
const notoSans = Noto_Sans_KR({
  variable: "--font-noto-sans",
  weight: ["400", "500", "700"],
  preload: false,
});

const jua = Jua({
  variable: "--font-jua",
  weight: "400",
  preload: false,
});

export const metadata: Metadata = {
  title: "위버스 안심의 밤",
  description:
    "린라오쉬에 쉐프가 4cm 안심 스테이크를 대접하는 맡김차림. 선착순 10명.",
};

export const viewport: Viewport = {
  themeColor: "#05070f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${notoSans.variable} ${jua.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
