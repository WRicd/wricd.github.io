import { readFile, writeFile } from 'node:fs/promises';

// English is served at root (/); Chinese counterpart lives at /zh/.
const siteUrl = new URL(process.argv[2] || 'https://wricd.github.io/');
const projects = JSON.parse(await readFile(new URL('../js/projects.json', import.meta.url), 'utf8'));
const pairs = ['', 'projects/', 'about/', 'resume/'].map((path) => [path, `zh/${path}`]);
projects
  .filter((project) => !project.placeholder && project.detail !== false)
  .forEach((project) => {
    pairs.push([project.page, `zh/${project.page}`]);
  });

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const urls = pairs.flatMap(([en, zh]) => {
  const enUrl = escapeXml(new URL(en, siteUrl).href);
  const zhUrl = escapeXml(new URL(zh, siteUrl).href);
  return [enUrl, zhUrl].map(
    (url) => `  <url>
    <loc>${url}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}"/>
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${zhUrl}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}"/>
  </url>`
  );
});

await writeFile(
  new URL('../sitemap.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
);
console.log(`Generated sitemap.xml with ${urls.length} URLs.`);
