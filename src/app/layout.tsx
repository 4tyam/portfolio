import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aty.am"),
  title: {
    default: "aditya atyam",
    template: "%s · aditya atyam",
  },
  description: "building stuff",
  icons: {
    icon: "/favicon.ico",
    apple: [{ url: "/apple-icon.png" }],
    shortcut: ["/shortcut-icon.png"],
  },
  openGraph: {
    title: "aditya atyam",
    description: "building stuff",
    url: "https://aty.am",
    siteName: "aditya atyam",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col overflow-x-hidden font-sans antialiased`}
      >
        <Header />
        <main className="flex w-full flex-1 flex-col">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
