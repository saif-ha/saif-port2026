import type { Metadata } from "next";
import Portfolio from "../components/Portfolio";
import { copy } from "../../content/site";
export const metadata: Metadata = {
  title: copy.ar.headline,
  description: copy.ar.bio,
  alternates: {
    canonical: "/ar",
    languages: { en: "/", fr: "/fr", "ar-TN": "/ar", "x-default": "/" },
  },
  openGraph: {
    locale: "ar_TN",
    url: "/ar",
    title: copy.ar.headline,
    description: copy.ar.bio,
  },
};
export default function Tunisian() {
  return <Portfolio lang="ar" />;
}
