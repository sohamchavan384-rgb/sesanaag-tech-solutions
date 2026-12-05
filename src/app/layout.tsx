import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../components/providers/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  metadataBase: new URL("https://anantasesa.com"), // Replace with your real domain later
  title: "Ananta Sesa | The Sovereign Agency OS",
  description: "The unseen, immovable bed of infrastructure that handles the heavy lifting.",
  
  // Points to /public/assets/favicon.svg
  icons: {
    icon: "/assets/favicon.svg",
    apple: "/assets/apple-icon.jpg", 
  },

  // Points to /public/assets/opengraph-image.jpg
  openGraph: {
    title: "Ananta Sesa | The Unified Developer Engine",
    description: "The Synthetic Agency built into a single local codebase.",
    url: "https://anantasesa.com/assets/opengraph-image.jpg",
    siteName: "Ananta Sesa",
    images: [
      {
        url: "/assets/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ananta Sesa - The Sovereign Agency OS",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ananta Sesa | The Unified Developer Engine",
    description: "The unseen, immovable bed of infrastructure that handles the heavy lifting.",
    images: ["/assets/opengraph-image.jpg"],
  },
};

export const viewport = {
  themeColor: "#0A0A0A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable} font-sans antialiased selection:bg-emerald-500/30`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <main className="min-h-screen flex flex-col bg-[#F3F4F6] dark:bg-[#0A0A0A] text-gray-900 dark:text-[#F3F4F6] transition-colors duration-300">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}