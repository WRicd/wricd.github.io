import { readFile, writeFile } from 'node:fs/promises';

// Use the same production origin as robots.txt; optionally pass a new origin.
const siteUrl = new URL(process.argv[2] || 'https://wricd.github.io/');
const projects = JSON.parse(await readFile(new URL('../js/projects.json', import.meta.url), 'utf8'));
const pairs = ['', 'projects/', 'about/', 'resume/'].map((path) => [path, `en/${path}`]);
projects.filter((project) => !project.placeholder && project.detail !== false).forEach((project) => {
  pairs.push([project.page, `en/${project.page}`]);
});

const escapeXml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const urls = pairs.flatMap(([zh, en]) => {
  const zhUrl = escapeXml(new URL(zh, siteUrl).href);
  const enUrl = escapeXml(new URL(en, siteUrl).href);
  return [zhUrl, enUrl].map((url) => `  <url>
    <loc>${url}</loc>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhUrl}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${zhUrl}"/>
  </url>`);
});

await writeFile(new URL('../sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`);
console.log(`Generated sitemap.xml with ${urls.length} URLs.`);
