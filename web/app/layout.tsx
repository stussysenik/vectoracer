import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "vectoracer — bitmap to vector autotracer",
  description: "High-performance bitmap-to-vector autotracer powered by WASM",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
