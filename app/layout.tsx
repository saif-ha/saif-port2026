import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import { headers } from "next/headers";
import { Analytics } from "@vercel/analytics/next";
import { description, headline, origin } from "../content/site";
import "./globals.css";
import "./design.css";
const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});
const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: `Saif Eddine Harbaoui — ${headline}`,
    template: "%s | Saif Eddine Harbaoui",
  },
  description,
  openGraph: {
    type: "website",
    url: origin,
    siteName: "Saif Eddine Harbaoui",
    title: `Saif Eddine Harbaoui — ${headline}`,
    description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const h = await headers();
  const nonce = h.get("x-nonce") || undefined;
  return (
    <html
      lang={
        h.get("x-language") === "ar"
          ? "ar-TN"
          : h.get("x-language") === "fr"
            ? "fr"
            : "en"
      }
      dir={h.get("x-language") === "ar" ? "rtl" : "ltr"}
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body>
        {children}
        <script
          nonce={nonce}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Saif Eddine Harbaoui",
              url: origin,
              description,
              jobTitle: headline,
              sameAs: [
                "https://github.com/saif-ha",
                "https://www.linkedin.com/in/harbaoui-saifeddine29/",
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
