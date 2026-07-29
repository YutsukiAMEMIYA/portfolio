import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";


const inter = Inter({
  subsets: ["latin"],
  weight: [
    "400",
    "500",
    "700",
    "900"
  ],
});


export const metadata: Metadata = {
  title: "RE:TOSiA",
  description:
    "RE:TOSiA Creative Technology Studio",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">

      <body className={inter.className}>

        {children}

      </body>

    </html>
  );
}