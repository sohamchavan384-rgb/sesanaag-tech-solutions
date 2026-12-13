
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const siteUrl = "https://sesanaag-tech-solutions.vercel.app";
const ogImage = "/assets/opengraph-image.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  // Browser tab title
  title: "SESANAAG TECH SOLUTIONS",

  description:
    "We build intelligent software, AI-powered business systems and powerful digital experiences. Build smarter. Operate better. Grow with confidence.",

  applicationName: "SESANAAG TECH SOLUTIONS",

  icons: {
    icon: "/assets/favicon.svg",
    apple: "/assets/apple-icon.jpg",
  },

  openGraph: {
    title: "SESANAAG TECH SOLUTIONS",
    description:
      "From intelligent software to AI-powered business systems, we turn complex ideas into powerful digital experiences.",
    url: siteUrl,
    siteName: "SESANAAG TECH SOLUTIONS",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "SESANAAG TECH SOLUTIONS",
        type: "image/jpeg",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SESANAAG TECH SOLUTIONS",
    description:
      "Intelligent software and AI-powered business systems.",
    images: [ogImage],
  },
};

export const viewport = {
  themeColor: "#030604",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrains.variable} font-sans antialiased selection:bg-emerald-500/30`}
      >
        <ThemeProvider>
          <main className="flex min-h-screen flex-col bg-white text-[#263c38] transition-colors duration-300 dark:bg-[#030604] dark:text-white">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
