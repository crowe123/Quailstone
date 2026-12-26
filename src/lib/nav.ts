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

// Static pages that exist in src/pages. The menu, footer and breadcrumbs read from here,
// so a page is only ever linked once it is in the build.
export const staticPages: Record<string, Link[]> = {
  hubs: [
    { href: '/services/', label: 'All services' },
    { href: '/areas/', label: 'All service areas' },
    { href: '/guide/', label: 'All guides' },
    { href: '/articles/', label: 'All articles' },
  ],
  tools: [
    { href: '/tools/', label: 'All tools' },
    { href: '/tools/cost-calculator/', label: 'Cost calculator' },
    { href: '/tools/yard-quiz/', label: 'Yard assessment quiz' },
    { href: '/resources/', label: 'Hiring checklist' },
  ],
  company: [
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
    { href: '/leave-a-review/', label: 'Leave a review' },
    { href: '/privacy/', label: 'Privacy' },
    { href: '/terms/', label: 'Terms' },
  ],
};
