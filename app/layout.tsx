import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paternidade de Deus",
  description:
    "I Congresso Internacional sobre Paternidade de Deus no Santuario Basilica do Divino Pai Eterno."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
