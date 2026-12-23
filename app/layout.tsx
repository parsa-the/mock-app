import type { Metadata } from "next";
import Providers from "./providers";
import "./globals.css";
import Header from "./components/Header";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-black">
        <Header />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
