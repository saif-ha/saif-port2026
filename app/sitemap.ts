import type { MetadataRoute } from "next";
import { origin } from "../content/site";
import { projects } from "../content/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/fr",
    ...projects.flatMap((p) => [
      `/projects/${p.slug}`,
      `/projects/${p.slug}?lang=fr`,
    ]),
  ].map((path) => ({
    url: origin + path,
    alternates: {
      languages: path.startsWith("/projects/")
        ? {
            en: origin + path.split("?")[0],
            fr: origin + path.split("?")[0] + "?lang=fr",
          }
        : { en: origin, fr: origin + "/fr" },
    },
  }));
}
