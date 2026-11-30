import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANDING_BLOGS, LANDING_BLOG_INDEX_META } from '../src/data/landingBlogs.ts';

const SITE = 'https://www.linkupbuild.com';
const PUB_DATE_ISO = '2026-11-05';
const PUB_DATETIME_ISO = '2026-11-05T09:00:00Z';
const PUB_RFC2822 = 'Thu, 05 Nov 2026 09:00:00 GMT';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function escXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 1. Generate dedicated /public/blog/sitemap.xml (Standard + Image + Google News tags)
const publicBlogDir = path.join(root, 'public', 'blog');
fs.mkdirSync(publicBlogDir, { recursive: true });

const blogSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
  <url>
    <loc>${SITE}/blog</loc>
    <lastmod>${PUB_DATE_ISO}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.95</priority>
  </url>
${LANDING_BLOGS.map(
  (post) => `  <url>
    <loc>${SITE}${post.path}</loc>
    <lastmod>${PUB_DATE_ISO}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.92</priority>
    <image:image>
      <image:loc>${SITE}${post.coverImage}</image:loc>
      <image:title>${escXml(post.title)}</image:title>
      <image:caption>${escXml(post.imageCaption)}</image:caption>
    </image:image>
    <news:news>
      <news:publication>
        <news:name>LINKUP Founder Journal</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${PUB_DATETIME_ISO}</news:publication_date>
      <news:title>${escXml(post.title)}</news:title>
    </news:news>
  </url>`,
).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(publicBlogDir, 'sitemap.xml'), blogSitemapXml, 'utf8');

// 2. Generate /public/blog/rss.xml
const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escXml(LANDING_BLOG_INDEX_META.title)}</title>
    <link>${SITE}/blog</link>
    <description>${escXml(LANDING_BLOG_INDEX_META.description)}</description>
    <language>en</language>
    <lastBuildDate>${PUB_RFC2822}</lastBuildDate>
    <atom:link href="${SITE}/blog/rss.xml" rel="self" type="application/rss+xml"/>
${LANDING_BLOGS.map(
  (post) => `    <item>
      <title>${escXml(post.title)}</title>
      <link>${SITE}${post.path}</link>
      <guid isPermaLink="true">${SITE}${post.path}</guid>
      <pubDate>${PUB_RFC2822}</pubDate>
      <category>${escXml(post.category)}</category>
      <description>${escXml(post.seoDescription)}</description>
    </item>`,
).join('\n')}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(publicBlogDir, 'rss.xml'), rssXml, 'utf8');

// 3. Ensure root sitemap.xml & public/sitemap.xml contain /blog and all 5 /blog/<slug> entries
const mainSitemapEntries = `  <url>
    <loc>${SITE}/blog</loc>
    <lastmod>${PUB_DATE_ISO}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.95</priority>
  </url>
${LANDING_BLOGS.map(
  (post) => `  <url>
    <loc>${SITE}${post.path}</loc>
    <lastmod>${PUB_DATE_ISO}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.92</priority>
    <image:image>
      <image:loc>${SITE}${post.coverImage}</image:loc>
      <image:title>${escXml(post.title)}</image:title>
      <image:caption>${escXml(post.imageCaption)}</image:caption>
    </image:image>
  </url>`,
).join('\n')}`;

for (const relPath of ['sitemap.xml', 'public/sitemap.xml']) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) continue;
  let xml = fs.readFileSync(full, 'utf8');
  // Strip any previous /blog entries so re-runs stay idempotent
  xml = xml.replace(/\s*<url>\s*<loc>https:\/\/www\.linkupbuild\.com\/blog(?:\/[a-z]+)?<\/loc>[\s\S]*?<\/url>/g, '');
  xml = xml.replace('</urlset>', `${mainSitemapEntries}\n</urlset>`);
  fs.writeFileSync(full, xml, 'utf8');
}

// 4. Prerender static HTML into dist/blog/index.html and dist/blog/<slug>/index.html when dist/index.html exists
const distIndexPath = path.join(root, 'dist', 'index.html');
if (fs.existsSync(distIndexPath)) {
  const baseHtml = fs.readFileSync(distIndexPath, 'utf8');
  const distBlogDir = path.join(root, 'dist', 'blog');
  fs.mkdirSync(distBlogDir, { recursive: true });
  fs.copyFileSync(path.join(publicBlogDir, 'sitemap.xml'), path.join(distBlogDir, 'sitemap.xml'));
  fs.copyFileSync(path.join(publicBlogDir, 'rss.xml'), path.join(distBlogDir, 'rss.xml'));

  function buildHeadCustomizedHtml({
    title,
    description,
    keywords,
    canonicalUrl,
    ogType,
    ogImage,
    ogImageAlt,
    extraMeta = '',
    jsonLdObject,
    prerenderedRootHtml,
  }) {
    let html = baseHtml;
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escHtml(title)}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${escHtml(description)}" />`,
    );
    html = html.replace(
      /<meta name="keywords" content="[^"]*"\s*\/>/,
      `<meta name="keywords" content="${escHtml(keywords)}" />`,
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${escHtml(canonicalUrl)}" />\n    <link rel="alternate" type="application/rss+xml" title="LINKUP Founder Journal" href="${SITE}/blog/rss.xml" />`,
    );
    html = html.replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${escHtml(ogType)}" />`);
    html = html.replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${escHtml(canonicalUrl)}" />`);
    html = html.replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escHtml(title)}" />`);
    html = html.replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escHtml(description)}" />`);
    html = html.replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${escHtml(ogImage)}" />`);
    html = html.replace(/<meta property="og:image:alt" content="[^"]*"\s*\/>/, `<meta property="og:image:alt" content="${escHtml(ogImageAlt)}" />`);
    html = html.replace(/<meta property="og:image:width" content="[^"]*"\s*\/>/, `<meta property="og:image:width" content="1200" />`);
    html = html.replace(/<meta property="og:image:height" content="[^"]*"\s*\/>/, `<meta property="og:image:height" content="675" />`);

    html = html.replace(/<meta property="twitter:url" content="[^"]*"\s*\/>/, `<meta property="twitter:url" content="${escHtml(canonicalUrl)}" />`);
    html = html.replace(/<meta property="twitter:title" content="[^"]*"\s*\/>/, `<meta property="twitter:title" content="${escHtml(title)}" />`);
    html = html.replace(/<meta property="twitter:description" content="[^"]*"\s*\/>/, `<meta property="twitter:description" content="${escHtml(description)}" />`);
    html = html.replace(/<meta property="twitter:image" content="[^"]*"\s*\/>/, `<meta property="twitter:image" content="${escHtml(ogImage)}" />`);
    html = html.replace(/<meta name="twitter:image:alt" content="[^"]*"\s*\/>/, `<meta name="twitter:image:alt" content="${escHtml(ogImageAlt)}" />`);

    const ldScript = `\n    ${extraMeta}\n    <script id="linkup-prerender-blog-ld" type="application/ld+json">${JSON.stringify(jsonLdObject)}</script>\n  </head>`;
    html = html.replace(/\s*<\/head>/, ldScript);

    html = html.replace('<div id="root"></div>', `<div id="root">${prerenderedRootHtml}</div>`);
    return html;
  }

  // Prerender /blog hub
  const hubJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        '@id': `${SITE}/blog#blog`,
        url: `${SITE}/blog`,
        name: LANDING_BLOG_INDEX_META.title,
        description: LANDING_BLOG_INDEX_META.description,
        inLanguage: 'en',
        publisher: { '@type': 'Organization', name: 'LINKUP', url: SITE },
        blogPost: LANDING_BLOGS.map((b) => ({
          '@type': 'BlogPosting',
          headline: b.title,
          url: `${SITE}${b.path}`,
          datePublished: PUB_DATE_ISO,
          image: `${SITE}${b.coverImage}`,
          author: { '@type': 'Person', name: b.author },
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Five Reports Explaining Why Building Alone Is Dangerous',
        numberOfItems: LANDING_BLOGS.length,
        itemListElement: LANDING_BLOGS.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE}${b.path}`,
          name: b.title,
        })),
      },
    ],
  };

  const hubRootHtml = `<main><section><h1>Why Building Alone Is Dangerous</h1><p>${escHtml(
    LANDING_BLOG_INDEX_META.description,
  )}</p>${LANDING_BLOGS.map(
    (b) =>
      `<article><h2><a href="${b.path}">${escHtml(b.title)}</a></h2><p>${escHtml(
        b.subtitle,
      )}</p><p>By ${escHtml(b.author)} • ${escHtml(b.publishedLabel)} • ${escHtml(b.readTime)}</p></article>`,
  ).join('')}</section></main>`;

  const hubHtml = buildHeadCustomizedHtml({
    title: LANDING_BLOG_INDEX_META.title,
    description: LANDING_BLOG_INDEX_META.description,
    keywords: 'why building alone is dangerous, solo founder burnout, startup cofounder, find a cofounder, LINKUP blog',
    canonicalUrl: `${SITE}/blog`,
    ogType: 'website',
    ogImage: `${SITE}/images/landingblog/burnout.webp`,
    ogImageAlt: LANDING_BLOGS[0].imageAlt,
    jsonLdObject: hubJsonLd,
    prerenderedRootHtml: hubRootHtml,
  });
  fs.writeFileSync(path.join(distBlogDir, 'index.html'), hubHtml, 'utf8');

  // Prerender each of the 5 blog essays
  for (const post of LANDING_BLOGS) {
    const fullText = post.sections.flatMap((s) => s.paragraphs).join('\n\n');
    const wordCount = fullText.split(/\s+/).filter(Boolean).length;
    const postJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          '@id': `${SITE}${post.path}#article`,
          mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}${post.path}` },
          headline: post.title,
          description: post.seoDescription,
          articleSection: post.category,
          inLanguage: 'en',
          wordCount,
          datePublished: PUB_DATETIME_ISO,
          dateModified: PUB_DATETIME_ISO,
          keywords: post.keywords.join(', '),
          articleBody: fullText,
          image: {
            '@type': 'ImageObject',
            url: `${SITE}${post.coverImage}`,
            contentUrl: `${SITE}${post.coverImage}`,
            width: 1200,
            height: 675,
            caption: post.imageCaption,
          },
          author: {
            '@type': 'Person',
            '@id': `${SITE}/#tanaka-gaadzikwa`,
            name: post.author,
            jobTitle: post.authorRole,
            url: `${SITE}/founder`,
          },
          publisher: {
            '@type': 'Organization',
            name: 'LINKUP',
            url: SITE,
            logo: {
              '@type': 'ImageObject',
              url: `${SITE}/images/logo.png`,
            },
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: 'Founder Journal', item: `${SITE}/blog` },
            { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE}${post.path}` },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: { '@type': 'Answer', text: f.answer },
          })),
        },
      ],
    };

    const siblings = LANDING_BLOGS.filter((b) => b.slug !== post.slug);
    const articleRootHtml = `<main><article itemScope itemType="https://schema.org/BlogPosting"><header><p>${escHtml(
      post.reportNumber,
    )} • ${escHtml(post.category)} • ${escHtml(post.readTime)}</p><h1 itemProp="headline">${escHtml(
      post.title,
    )}</h1><p itemProp="description">${escHtml(post.subtitle)}</p><p>By <span itemProp="author">${escHtml(
      post.author,
    )}</span> • ${escHtml(post.authorRole)} • Published ${escHtml(post.publishedLabel)}</p></header><figure itemProp="image" itemScope itemType="https://schema.org/ImageObject"><img src="${escHtml(
      post.coverImage,
    )}" alt="${escHtml(post.imageAlt)}" width="1200" height="675" itemProp="contentUrl url" /><figcaption itemProp="caption">${escHtml(
      post.imageCaption,
    )}</figcaption></figure><aside><h2>Key Founder Takeaways</h2><ul>${post.keyTakeaways
      .map((t) => `<li>${escHtml(t)}</li>`)
      .join('')}</ul></aside><div itemProp="articleBody">${post.sections
      .map(
        (sec) =>
          `<section id="${escHtml(sec.id)}"><h2>${escHtml(sec.heading)}</h2>${sec.paragraphs
            .map((p) => `<p>${escHtml(p)}</p>`)
            .join('')}</section>`,
      )
      .join('')}</div><section><h2>Common Questions On Solo Startup Risk</h2>${post.faqs
      .map((f) => `<div><h3>${escHtml(f.question)}</h3><p>${escHtml(f.answer)}</p></div>`)
      .join('')}</section><nav aria-label="More founder reports"><h2>Continue Reading The Solo Risk Series</h2><ul>${siblings
      .map((s) => `<li><a href="${s.path}">${escHtml(s.title)}</a></li>`)
      .join('')}<li><a href="/blog">All 5 Solo Founder Risk Reports</a></li></ul></nav></article></main>`;

    const extraMeta = [
      `<meta name="googlebot" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
      `<meta property="article:published_time" content="${PUB_DATETIME_ISO}" />`,
      `<meta property="article:modified_time" content="${PUB_DATETIME_ISO}" />`,
      `<meta property="article:author" content="${escHtml(post.author)}" />`,
      `<meta property="article:section" content="${escHtml(post.category)}" />`,
    ].join('\n    ');

    const postHtml = buildHeadCustomizedHtml({
      title: post.seoTitle,
      description: post.seoDescription,
      keywords: post.keywords.join(', '),
      canonicalUrl: `${SITE}${post.path}`,
      ogType: 'article',
      ogImage: `${SITE}${post.coverImage}`,
      ogImageAlt: post.imageAlt,
      extraMeta,
      jsonLdObject: postJsonLd,
      prerenderedRootHtml: articleRootHtml,
    });

    const postOutDir = path.join(distBlogDir, post.slug);
    fs.mkdirSync(postOutDir, { recursive: true });
    fs.writeFileSync(path.join(postOutDir, 'index.html'), postHtml, 'utf8');
  }

  // 5. Prerender dedicated identity & product entity pages (/founder, /linkup, /linky-ai, /projects)
  const entityPages = [
    {
      slug: 'founder',
      title: 'Tanaka Gaadzikwa — Entrepreneur and Businessman, AI Builder & Founder of LINKUP',
      description:
        'Official profile and biography of Tanaka Gaadzikwa, Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP, AI product builder, and Founder of Linky AI in Harare, Zimbabwe.',
      keywords:
        'Tanaka Gaadzikwa, Tanaka Prince Gaadzikwa, Entrepreneur and businessman, Tanaka Gaadzikwa entrepreneur and businessman, Zimbabwean entrepreneur and businessman, Tanaka Gaadzikwa Zimbabwe, Tanaka Gaadzikwa Harare, Tanaka Gaadzikwa entrepreneur, Tanaka Gaadzikwa businessman, Tanaka Gaadzikwa founder, Tanaka Gaadzikwa AI builder, Startup Cupid, The Minister of AI, LINKUP, Linky AI',
      canonical: `${SITE}/founder`,
      ogType: 'profile',
      ogImage: 'https://i.ibb.co/pvvN63sV/20260526-181511.webp',
      ogImageAlt: 'Tanaka Gaadzikwa — Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: `${SITE}/founder`,
        name: 'Tanaka Gaadzikwa — Entrepreneur and businessman, Founder & CEO of LINKUP',
        mainEntity: { '@id': `${SITE}/#tanaka-gaadzikwa` },
        about: { '@id': `${SITE}/#tanaka-gaadzikwa` },
      },
      html: `<main><section><h1>Tanaka Gaadzikwa — Entrepreneur and Businessman, AI Builder &amp; Founder of LINKUP</h1><p>Tanaka Gaadzikwa is a Zimbabwean entrepreneur and businessman, Founder &amp; CEO of LINKUP, AI product builder, and Founder of Linky AI based in Harare, Zimbabwe. Known as Startup Cupid and The Minister of AI.</p><h2>Notable Milestones</h2><ul><li>Founded and developed LINKUP independently and launched on Google Play</li><li>Built Linky AI matchmaking assistant and a community of 77+ active founders</li><li>Built an audience of approximately 2,500 LinkedIn followers</li><li>Invited to speak at PromptHall November 2026 virtual seminar</li></ul><h2>Official Profiles</h2><p><a href="https://tanakagaadzikwa.com">Official Website</a> • <a href="https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/">LinkedIn</a> • <a href="https://github.com/tanakaprince49-cell/">GitHub</a> • <a href="/linkup">LINKUP</a> • <a href="/linky-ai">Linky AI</a> • <a href="/projects">Projects</a></p></section></main>`,
    },
    {
      slug: 'linkup',
      title: 'LINKUP — AI-Powered Co-Founder Matching & Startup Networking Platform',
      description:
        'LINKUP is an AI-powered networking and co-founder matching platform founded by Tanaka Gaadzikwa in Harare, Zimbabwe, connecting founders, developers, and designers with Linky AI.',
      keywords:
        'LINKUP, LINKUP app, LINKUP founder, LINKUP CEO, Tanaka Gaadzikwa LINKUP, AI networking platform, AI-powered networking platform, founder matchmaking, co-founder matching platform, find a co-founder, LINKUP Zimbabwe, LINKUP Africa',
      canonical: `${SITE}/linkup`,
      ogType: 'website',
      ogImage: `${SITE}/images/logo.png`,
      ogImageAlt: 'LINKUP — AI-powered networking platform founded by Tanaka Gaadzikwa',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: `${SITE}/linkup`,
        name: 'LINKUP — AI-Powered Networking Platform',
        about: { '@id': `${SITE}/#organization` },
        mainEntity: { '@id': `${SITE}/#app` },
      },
      html: `<main><section><h1>LINKUP — AI-Powered Co-Founder Matching &amp; Networking by Tanaka Gaadzikwa</h1><p>Founded by Zimbabwean entrepreneur and businessman Tanaka Gaadzikwa in Harare, Zimbabwe, LINKUP connects startup founders, developers, designers, and ambitious builders through AI-powered matchmaking and Linky AI.</p><p><a href="/linky-ai">Linky AI</a> • <a href="/founder">About Tanaka Gaadzikwa</a> • <a href="/projects">Projects</a></p></section></main>`,
    },
    {
      slug: 'linky-ai',
      title: 'Linky AI — Intelligent AI Matchmaking Assistant for LINKUP',
      description:
        'Linky AI is an AI matchmaking and networking assistant built by Tanaka Gaadzikwa using Large Language Models, Google Gemini AI, and autonomous AI agent workflows for founder discovery.',
      keywords:
        'Linky AI, Linky artificial intelligence, Linky AI assistant, Linky AI matchmaking, AI matchmaking assistant, AI networking assistant, AI agents, AI automation, Google Gemini AI, Large Language Models, Tanaka Gaadzikwa',
      canonical: `${SITE}/linky-ai`,
      ogType: 'website',
      ogImage: `${SITE}/images/showcase/linky-ai-chat.webp`,
      ogImageAlt: 'Linky AI — AI matchmaking assistant inside LINKUP',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        url: `${SITE}/linky-ai`,
        name: 'Linky AI — AI Matchmaking Assistant',
        about: { '@id': `${SITE}/#linky-ai` },
        mainEntity: { '@id': `${SITE}/#linky-ai` },
      },
      html: `<main><section><h1>Linky AI — Intelligent AI Matchmaking Assistant Created by Tanaka Gaadzikwa</h1><p>Linky AI is LINKUP's AI networking and co-founder matchmaking assistant, powered by Google Gemini AI, Large Language Models, and autonomous AI agent workflows to connect startup founders, engineers, and designers.</p><p><a href="/linkup">LINKUP Platform</a> • <a href="/founder">About Tanaka Gaadzikwa</a> • <a href="/projects">Projects</a></p></section></main>`,
    },
    {
      slug: 'projects',
      title: 'Tanaka Gaadzikwa Projects — LINKUP, Linky AI & Technology Ventures',
      description:
        'AI products, business ventures, and software portfolio of Zimbabwean entrepreneur and businessman Tanaka Gaadzikwa: LINKUP, Linky AI, full-stack web and mobile platforms, and GitHub work.',
      keywords:
        'Tanaka Gaadzikwa projects, Tanaka Gaadzikwa portfolio, Entrepreneur and businessman, full-stack developer, React Native developer, React developer, TypeScript developer, Node.js developer, Firebase development, AI automation',
      canonical: `${SITE}/projects`,
      ogType: 'website',
      ogImage: `${SITE}/images/logo.png`,
      ogImageAlt: 'Tanaka Gaadzikwa ventures, AI products, and software projects',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${SITE}/projects`,
        name: 'Tanaka Gaadzikwa — AI & Technology Ventures Portfolio',
        author: { '@id': `${SITE}/#tanaka-gaadzikwa` },
      },
      html: `<main><section><h1>Tanaka Gaadzikwa — AI Products, Business Ventures &amp; Software Portfolio</h1><p>AI products, business ventures, and web and mobile platforms founded by Zimbabwean entrepreneur and businessman Tanaka Gaadzikwa in Harare, Zimbabwe: LINKUP, Linky AI, LINKUP Web Platform &amp; Founder Journal, and open-source GitHub builds.</p><p><a href="/linkup">LINKUP</a> • <a href="/linky-ai">Linky AI</a> • <a href="/founder">Founder Biography</a></p></section></main>`,
    },
  ];

  for (const page of entityPages) {
    const outDir = path.join(root, 'dist', page.slug);
    fs.mkdirSync(outDir, { recursive: true });
    const rendered = buildHeadCustomizedHtml({
      title: page.title,
      description: page.description,
      keywords: page.keywords,
      canonicalUrl: page.canonical,
      ogType: page.ogType,
      ogImage: page.ogImage,
      ogImageAlt: page.ogImageAlt,
      jsonLdObject: page.jsonLd,
      prerenderedRootHtml: page.html,
    });
    fs.writeFileSync(path.join(outDir, 'index.html'), rendered, 'utf8');
  }
  console.log(`Prerendered /blog hub + ${LANDING_BLOGS.length} static SEO articles + ${entityPages.length} entity pages into dist/`);
}
