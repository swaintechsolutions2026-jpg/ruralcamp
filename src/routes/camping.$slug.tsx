import { createFileRoute, notFound } from "@tanstack/react-router";
import { STAYS } from "@/lib/catalog";
import { findLocation } from "@/lib/camps";
import { ProductDetail } from "@/components/site/ProductDetail";
import { LocationDetail } from "@/components/site/LocationDetail";

// Serves both the three camping locations (Thuria 1, Thuria 2, Rani Duduma) and the
// existing stays (Deomali, Talamali, Rural Stay, Ramachandi) — their URLs are unchanged.
export const Route = createFileRoute("/camping/$slug")({
  loader: ({ params }) => {
    if (findLocation(params.slug)) return { slug: params.slug, kind: "location" as const };
    const p = STAYS.find((t) => t.slug === params.slug);
    if (!p) throw notFound();
    return { slug: p.slug, kind: "stay" as const };
  },
  head: ({ loaderData }) => {
    if (loaderData?.kind === "location") {
      const l = findLocation(loaderData.slug)!;
      const title = `${l.name} — ${l.experience} | Rural Camps`;
      const description = `${l.name}: ${l.experience.toLowerCase()} in ${l.place}. Camping ₹500 per person, GST included.${l.hasCottage ? " Mati cottages ₹500 per person, minimum 7 per room." : ""}`;
      return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:image", content: l.hero }] };
    }
    const t = loaderData && STAYS.find((x) => x.slug === loaderData.slug);
    if (!t) return { meta: [{ title: "Stay not found — Rural Camps" }, { name: "robots", content: "noindex" }] };
    const title = `${t.title} — ${t.location} | Rural Camps`;
    return { meta: [{ title }, { name: "description", content: t.summary }, { property: "og:title", content: title }, { property: "og:description", content: t.summary }] };
  },
  component: Page,
});

function Page() {
  const { slug, kind } = Route.useLoaderData();
  if (kind === "location") return <LocationDetail location={findLocation(slug)!} />;
  return <ProductDetail product={STAYS.find((t) => t.slug === slug)!} />;
}
