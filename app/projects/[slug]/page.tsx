import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { projects } from "../../../content/projects";
import { copy } from "../../../content/site";
import Architecture from "../../components/Architecture";
import Language from "../../components/Language";
type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
};
export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const requested = (await searchParams).lang;
  const lang = requested === "ar" ? "ar" : requested === "fr" ? "fr" : "en";
  const p = projects.find((p) => p.slug === slug);
  return p
    ? {
        title: p.title,
        description: p.story[lang].summary,
        alternates: {
          canonical: `/projects/${slug}${lang === "en" ? "" : `?lang=${lang}`}`,
          languages: {
            en: `/projects/${slug}`,
            fr: `/projects/${slug}?lang=fr`,
            "ar-TN": `/projects/${slug}?lang=ar`,
          },
        },
        openGraph: {
          title: p.title,
          description: p.story[lang].summary,
          url: `/projects/${slug}`,
        },
      }
    : {};
}
export default async function ProjectPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const requested = (await searchParams).lang;
  const lang = requested === "ar" ? "ar" : requested === "fr" ? "fr" : "en";
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const c = copy[lang];
  const story = p.story[lang];
  return (
    <main className="detail wrap">
      <Language lang={lang} />
      <Link
        className="text-link"
        href={`${lang === "en" ? "/" : `/${lang}`}#projects`}
      >
        ← {c.back}
      </Link>
      <h1>{p.title}</h1>
      <p>{story.summary}</p>
      <div className="tags">
        {p.tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <Architecture steps={p.flow} />
      {(["problem", "approach", "result"] as const).map((k) => (
        <section className="detail-story" key={k}>
          <h2>{c[k]}</h2>
          <p>{story[k]}</p>
        </section>
      ))}
      {p.github && (
        <a className="button" href={p.github}>
          {c.source}
        </a>
      )}
      <Link
        className="button primary"
        href={`${lang === "en" ? "/" : `/${lang}`}#contact`}
      >
        {c.contact}
      </Link>
    </main>
  );
}
