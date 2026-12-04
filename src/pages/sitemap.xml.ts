import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString().replace(/\/$/, '') ?? 'https://sooraj3d.com';
  const guides = (await getCollection('guides')).sort((a, b) => a.data.order - b.data.order);

  const staticPaths = ['/', '/about', '/contact', '/privacy-policy', '/terms'];
  const guidePaths = guides.map((guide) => `/guides/${guide.id}`);
  const allPaths = [...staticPaths, ...guidePaths];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths.map((path) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
