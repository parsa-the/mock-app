import type { Metadata } from "next";
import Providers from "./providers";
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-black">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
