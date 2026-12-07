import type { Metadata } from "next";
import Portfolio from "../components/Portfolio";
import { copy } from "../../content/site";
export const metadata: Metadata = {
  title: copy.fr.headline,
  description: copy.fr.bio,
  alternates: {
    canonical: "/fr",
    languages: { en: "/", fr: "/fr", "ar-TN": "/ar", "x-default": "/" },
  },
  openGraph: {
    locale: "fr_FR",
    url: "/fr",
    title: copy.fr.headline,
    description: copy.fr.bio,
  },
};
export default function French() {
  return <Portfolio lang="fr" />;
}
