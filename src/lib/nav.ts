import { getCollection } from 'astro:content';

export type Link = { href: string; label: string };
const byOrder = (a: any, b: any) => a.data.order - b.data.order || a.data.h1.localeCompare(b.data.h1);
const live = (e: any) => e.id && e.id.length > 0;

export async function getNav() {
  const [services, areas, guides, articles] = await Promise.all([
    getCollection('services'), getCollection('areas'), getCollection('guides'), getCollection('articles'),
  ]);
  const svc = services.filter(live).sort(byOrder);
  const ar = areas.filter(live).sort(byOrder);
  const gd = guides.filter(live).sort(byOrder);
  const art = articles.filter(live).sort(byOrder);

  const serviceLinks: Link[] = svc.map((s) => ({ href: `/services/${s.id}/`, label: s.data.name }));
  const areaLinks: Link[] = ar.map((a) => ({ href: `/areas/${a.id}/`, label: a.data.place }));
  const guideLinks: Link[] = gd.map((g) => ({ href: `/guide/${g.id}/`, label: g.data.h1 }));
  const articleLinks: Link[] = art.map((a) => ({ href: `/articles/${a.id}/`, label: a.data.h1 }));

  return { serviceLinks, areaLinks, guideLinks, articleLinks, svc, ar, gd, art };
}

// Static pages that exist in src/pages. Hubs and tools are added here as they are built,
// so the menu never links to a page that is not in the build.
export const staticPages: Record<string, Link[]> = {
  hubs: [],
  tools: [],
  company: [],
};
