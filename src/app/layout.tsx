import type { Metadata } from "next";
import ScrollCoordinator from "@/components/ScrollCoordinator";
import { asap, geistMono, instrumentSerif } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ellie's Oats Ltd",
  description: "The UK's only b.y.o oat bowl & iced matcha",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${asap.variable} ${instrumentSerif.variable} ${geistMono.variable}`}
    >
      <body className="antialiased font-sans">
        <ScrollCoordinator />
        {children}
      </body>
    </html>
  );
}
