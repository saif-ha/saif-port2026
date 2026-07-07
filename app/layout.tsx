import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saifharbaoui.dev"),
  title: {
    default: "Saif Eddine Harbaoui — Full Stack Developer & DevOps Engineer",
    template: "%s | Saif Eddine Harbaoui",
  },
  description:
    "RHCSA-certified Full Stack Developer from Tunisia specializing in Python/FastAPI, Angular, Flutter, and DevOps. Building scalable web & mobile applications with a security-first, Linux-native mindset.",
  keywords: [
    "Saif Eddine Harbaoui",
    "Full Stack Developer",
    "DevOps Engineer",
    "RHCSA",
    "Python",
    "FastAPI",
    "Angular",
    "Flutter",
    "Tunisia",
    "Remote Developer",
    "Software Engineer",
  ],
  authors: [{ name: "Saif Eddine Harbaoui", url: "https://github.com/saif-ha" }],
  creator: "Saif Eddine Harbaoui",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://saifharbaoui.dev",
    title: "Saif Eddine Harbaoui — Full Stack Developer & DevOps Engineer",
    description:
      "RHCSA-certified Full Stack Developer building scalable web & mobile applications with a security-first, Linux-native mindset.",
    siteName: "Saif Eddine Harbaoui Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Saif Eddine Harbaoui — Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saif Eddine Harbaoui — Full Stack Developer & DevOps Engineer",
    description:
      "RHCSA-certified Full Stack Developer building scalable web & mobile applications with a security-first, Linux-native mindset.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
