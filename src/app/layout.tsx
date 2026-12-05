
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

  title: "Sesanaag Tech Solution | Intelligent Software & AI Systems",

  description:
    "We build intelligent software, AI-powered business systems and powerful digital experiences. Build smarter. Operate better. Grow with confidence.",

  applicationName: "Sesanaag Tech Solution",

  icons: {
    icon: "/assets/favicon.svg",
    apple: "/assets/apple-icon.jpg",
  },

  openGraph: {
    title: "Sesanaag Tech Solution",
    description:
      "From intelligent software to AI-powered business systems, we turn complex ideas into powerful digital experiences.",
    url: siteUrl,
    siteName: "Sesanaag Tech Solution",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Sesanaag Tech Solution",
        type: "image/jpeg",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sesanaag Tech Solution",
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
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          <main className="flex min-h-screen flex-col bg-[#F3F4F6] text-gray-900 transition-colors duration-300 dark:bg-[#0A0A0A] dark:text-[#F3F4F6]">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
