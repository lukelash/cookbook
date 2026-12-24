import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "Cookbook", description: "Our recipes" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  );
}
