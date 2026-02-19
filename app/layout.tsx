import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "ZAITSEV GROUP — eSIM. Интернет без границ",
  description:
    "Мобильный интернет нового поколения. Без ограничений, без сложностей. Подключите eSIM за 5 минут и пользуйтесь интернетом в любой точке мира.",
  keywords: ["eSIM", "мобильный интернет", "без ограничений", "ZAITSEV GROUP"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
