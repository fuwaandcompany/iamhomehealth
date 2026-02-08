import type { Metadata } from "next";
import { Inter } from "next/font/google";
import StructuredData from "@/components/StructuredData";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IAM Home Health Care Services LLC - Licensed Home Health Care (RSA-02989)",
  description: "Licensed home health care services (RSA-02989) providing compassionate and personalized care for your loved ones in Maryland.",
  keywords: "home health, healthcare, nursing, elderly care, home care services, RSA license, Maryland home health",
  icons: {
    icon: '/images/iamlogo.png',
    shortcut: '/images/iamlogo.png',
    apple: '/images/iamlogo.png',
  },
  openGraph: {
    title: "IAM Home Health Care Services LLC - Licensed Home Health Care",
    description: "Licensed home health care services (RSA-02989) providing compassionate and personalized care for your loved ones in Maryland.",
    type: "website",
    images: [
      {
        url: '/images/iamlogo.png',
        width: 512,
        height: 512,
        alt: 'IAM Home Health Care Services Logo',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StructuredData />
        <main className="min-h-screen bg-white">
          {children}
        </main>
      </body>
    </html>
  );
}
