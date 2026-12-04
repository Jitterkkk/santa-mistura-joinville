import type { MetadataRoute } from "next";
import { ALLOW_INDEXING, SITE_URL } from "@/data/site";

// O rastreio continua liberado mesmo com indexação desligada: o noindex vive no
// <meta name="robots"> (layout.tsx) e o Google ignora noindex de página bloqueada
// no robots.txt. O sitemap só é anunciado quando o site pode ser indexado.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    ...(ALLOW_INDEXING ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
