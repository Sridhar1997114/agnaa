import { BLOG_POSTS } from '@/app/blog/data';
import { calculators } from '@/lib/calculators';
import { PORTFOLIO_2026_PROJECTS } from '@/data/portfolio2026';
import { MASTER_STUDIO_REGISTRY } from '@/data/studioProjects';
import { LOCAL_AREA_PAGES, SERVICE_LANDING_PAGES } from '@/data/seoLandingPages';

export async function GET() {
  const lastmod = new Date().toISOString().split('T')[0];

  const entries: Array<{ loc: string; priority: string; changefreq: string }> = [
    { loc: 'https://agnaa.in', priority: '1.0', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/about', priority: '0.9', changefreq: 'monthly' },
    { loc: 'https://agnaa.in/architects', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/portfolio/2026', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/design-studio', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/constructions', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/start-project', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/estimate', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/calc', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/cad-vastu', priority: '0.8', changefreq: 'monthly' },
    { loc: 'https://agnaa.in/blog', priority: '0.9', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/voice', priority: '0.8', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/ai', priority: '0.8', changefreq: 'monthly' },
    { loc: 'https://agnaa.in/foundation', priority: '0.8', changefreq: 'monthly' },
    { loc: 'https://agnaa.in/privacy', priority: '0.5', changefreq: 'yearly' },
    { loc: 'https://agnaa.in/terms', priority: '0.5', changefreq: 'yearly' },
    { loc: 'https://agnaa.in/llms.txt', priority: '0.7', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/llms.json', priority: '0.7', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/llms-full.txt', priority: '0.7', changefreq: 'weekly' },
    { loc: 'https://agnaa.in/llms-full.json', priority: '0.7', changefreq: 'weekly' },
  ];

  const seen = new Set(entries.map((e) => e.loc));
  const add = (loc: string, priority: string, changefreq: string) => {
    if (!seen.has(loc)) {
      seen.add(loc);
      entries.push({ loc, priority, changefreq });
    }
  };

  for (const area of LOCAL_AREA_PAGES) {
    add(`https://agnaa.in/architects/${area.slug}`, '0.9', 'monthly');
  }

  for (const svc of SERVICE_LANDING_PAGES) {
    add(`https://agnaa.in/services/${svc.slug}`, '0.9', 'monthly');
  }

  for (const calc of calculators) {
    if (calc.path && calc.path.startsWith('/calc/')) {
      add(`https://agnaa.in${calc.path}`, '0.8', 'monthly');
    }
  }

  for (const project of PORTFOLIO_2026_PROJECTS) {
    add(`https://agnaa.in/portfolio/2026/${project.slug}`, '0.8', 'monthly');
  }

  for (const project of MASTER_STUDIO_REGISTRY) {
    add(`https://agnaa.in/design-studio/${project.id}`, '0.7', 'monthly');
  }

  for (const post of BLOG_POSTS) {
    add(`https://agnaa.in/blog/${post.slug}`, '0.8', 'monthly');
  }

  const urlsXml = entries
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
