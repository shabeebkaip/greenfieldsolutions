import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/navigation/Navbar";

const inter = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space-grotesk', display: 'swap' });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Green Field Solutions | Enterprise Infrastructure",
    template: "%s | Green Field Solutions",
  },
  description:
    "Green Field Solutions delivers integrated technology infrastructure across data centers, enterprise networks, security systems, and smart building environments across Saudi Arabia.",
  keywords: [
    "enterprise infrastructure",
    "data centers",
    "enterprise networks",
    "security systems",
    "smart buildings",
    "infrastructure integration",
    "Saudi Arabia",
    "KSA",
    "Riyadh",
    "IT infrastructure",
    "mission-critical systems",
  ],
  authors: [{ name: "Green Field Solutions Co." }],
  creator: "Green Field Solutions Co.",
  publisher: "Green Field Solutions Co.",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Green Field Solutions",
    title: "Green Field Solutions | Enterprise Infrastructure",
    description:
      "Engineering mission-critical environments across Saudi Arabia. Data centers, enterprise networks, security systems, and smart buildings.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Green Field Solutions | Enterprise Infrastructure",
    description:
      "Engineering mission-critical environments across Saudi Arabia. Data centers, enterprise networks, security systems, and smart buildings.",
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", geistSans.variable, geistMono.variable, inter.variable, spaceGrotesk.variable, "font-sans")}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
