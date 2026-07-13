import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import PageRouter from "./page-router";
import { MouseProvider } from "@/components/providers/MouseProvider";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bernardo Brüggemann - Portfolio",
  description: "Software Engineer Intern Portfolio",
};

export default function RootLayout({
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <MouseProvider>
          <PageRouter />
        </MouseProvider>
      </body>
    </html>
  );
}
