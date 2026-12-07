import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Modelify Studio",
    template: "%s | Modelify Studio",
  },
  description: "Open-source prompts, guides, and examples for AI fashion photography and e-commerce visuals.",
  icons: { icon: "/icon.webp", apple: "/icon.webp" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
