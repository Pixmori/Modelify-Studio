import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Modelify Studio",
    template: "%s | Modelify Studio",
  },
  description: "An open-source AI fashion photography studio for e-commerce.",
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
