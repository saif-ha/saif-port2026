import type { Metadata } from "next";
import Portfolio from "./components/Portfolio";
export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: { en: "/", fr: "/fr", "ar-TN": "/ar", "x-default": "/" },
  },
};
export default function Home() {
  return <Portfolio lang="en" />;
}
