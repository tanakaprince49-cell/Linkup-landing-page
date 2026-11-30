import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LANDING_BLOGS, LANDING_BLOG_INDEX_META } from '../data/landingBlogs';
import { TANAKA_GALLERY_IMAGES } from '../data/tanakaGallery';
import {
  MASTER_SEO_KEYWORDS_META,
  PROJECTS_PORTFOLIO,
  SEO_KEYWORD_GROUPS,
} from '../data/seoIdentity';

// Per-route search metadata for the SPA: every crawlable page gets its own
// title, description, keywords, and canonical, duplicates point at their
// canonical twin, and unknown URLs are genuine noindex 404s.
const SITE = 'https://www.linkupbuild.com';
const HOME_TITLE = 'LINKUP by Tanaka Gaadzikwa | AI Co-Founder Networking';
const HOME_DESC =
  'LINKUP is an AI-powered networking and co-founder matching platform founded by Zimbabwean entrepreneur and businessman Tanaka Gaadzikwa in Harare, Zimbabwe, featuring Linky AI.';
const INDEX_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

type RouteMeta = {
  title: string;
  description: string;
  canonical: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
};

const BLOG_ROUTES: Record<string, RouteMeta> = Object.fromEntries(
  LANDING_BLOGS.map((post) => [
    post.path,
    {
      title: post.seoTitle,
      description: post.seoDescription,
      canonical: SITE + post.path,
      keywords: post.keywords.join(', '),
      ogImage: SITE + post.coverImage,
      ogType: 'article',
    },
  ]),
);

const ROUTES: Record<string, RouteMeta> = {
  '/': {
    title: HOME_TITLE,
    description: HOME_DESC,
    canonical: SITE + '/',
    keywords: MASTER_SEO_KEYWORDS_META,
  },
  '/index.html': {
    title: HOME_TITLE,
    description: HOME_DESC,
    canonical: SITE + '/',
    keywords: MASTER_SEO_KEYWORDS_META,
  },
  '/blog': {
    title: LANDING_BLOG_INDEX_META.title,
    description: LANDING_BLOG_INDEX_META.description,
    canonical: SITE + '/blog',
    keywords: [...SEO_KEYWORD_GROUPS.startupsAndAfrica, 'solo founder burnout', 'co-founder matching'].join(', '),
    ogImage: SITE + '/images/landingblog/burnout.webp',
  },
  ...BLOG_ROUTES,
  '/features': {
    title: 'LINKUP Features — AI Matchmaking, Linky AI & Builder Chemistry',
    description:
      'Explore AI matchmaking, Linky AI agent discovery, Builder League, Idea Deck AI analysis, and founder collaboration tools built by Tanaka Gaadzikwa.',
    canonical: SITE + '/features',
    keywords: [...SEO_KEYWORD_GROUPS.linkupAndLinky, ...SEO_KEYWORD_GROUPS.aiDevelopment.slice(0, 10)].join(', '),
  },
  '/builders': {
    title: 'Meet Founders, Developers & Builders on LINKUP',
    description:
      'Explore the global LINKUP builder directory to connect with startup founders, software developers, designers, and collaborators in Zimbabwe, Africa, and worldwide.',
    canonical: SITE + '/builders',
    keywords: [...SEO_KEYWORD_GROUPS.linkupAndLinky, 'founder directory', 'Zimbabwe tech startups'].join(', '),
  },
  '/directory': {
    title: 'Meet Founders, Developers & Builders on LINKUP',
    description:
      'Explore the global LINKUP builder directory to connect with startup founders, software developers, designers, and collaborators in Zimbabwe, Africa, and worldwide.',
    canonical: SITE + '/builders',
    keywords: [...SEO_KEYWORD_GROUPS.linkupAndLinky, 'founder directory'].join(', '),
  },
  '/founder': {
    title: 'Tanaka Gaadzikwa — Entrepreneur and Businessman, AI Builder & Founder of LINKUP',
    description:
      'Official profile and biography of Tanaka Gaadzikwa, Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP, AI product builder, and Founder of Linky AI in Harare, Zimbabwe.',
    canonical: SITE + '/founder',
    keywords: [
      ...SEO_KEYWORD_GROUPS.identity,
      ...SEO_KEYWORD_GROUPS.brandAndOpportunities,
      ...SEO_KEYWORD_GROUPS.aiDevelopment.slice(0, 8),
    ].join(', '),
    ogImage: 'https://i.ibb.co/pvvN63sV/20260526-181511.webp',
    ogType: 'profile',
  },
  '/about': {
    title: 'Tanaka Gaadzikwa — Entrepreneur and Businessman, AI Builder & Founder of LINKUP',
    description:
      'Official profile and biography of Tanaka Gaadzikwa, Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP, AI product builder, and Founder of Linky AI in Harare, Zimbabwe.',
    canonical: SITE + '/founder',
    keywords: [...SEO_KEYWORD_GROUPS.identity, ...SEO_KEYWORD_GROUPS.brandAndOpportunities].join(', '),
    ogImage: 'https://i.ibb.co/pvvN63sV/20260526-181511.webp',
    ogType: 'profile',
  },
  '/linkup': {
    title: 'LINKUP — AI-Powered Co-Founder Matching & Startup Networking Platform',
    description:
      'LINKUP is an AI-powered networking and co-founder matching platform founded by Tanaka Gaadzikwa in Harare, Zimbabwe, connecting founders, developers, and designers with Linky AI.',
    canonical: SITE + '/linkup',
    keywords: [...SEO_KEYWORD_GROUPS.linkupAndLinky, ...SEO_KEYWORD_GROUPS.startupsAndAfrica.slice(0, 12)].join(', '),
  },
  '/linky-ai': {
    title: 'Linky AI — Intelligent AI Matchmaking Assistant for LINKUP',
    description:
      'Linky AI is an AI matchmaking and networking assistant built by Tanaka Gaadzikwa using Large Language Models, Google Gemini AI, and autonomous AI agent workflows for founder discovery.',
    canonical: SITE + '/linky-ai',
    keywords: [
      'Linky AI',
      'Linky AI assistant',
      'Linky AI matchmaking',
      ...SEO_KEYWORD_GROUPS.aiDevelopment.slice(0, 16),
    ].join(', '),
  },
  '/linky': {
    title: 'Linky AI — Intelligent AI Matchmaking Assistant for LINKUP',
    description:
      'Linky AI is an AI matchmaking and networking assistant built by Tanaka Gaadzikwa using Large Language Models, Google Gemini AI, and autonomous AI agent workflows for founder discovery.',
    canonical: SITE + '/linky-ai',
    keywords: 'Linky AI, AI matchmaking assistant, Tanaka Gaadzikwa, LINKUP',
  },
  '/projects': {
    title: 'Tanaka Gaadzikwa Projects — LINKUP, Linky AI & Technology Ventures',
    description:
      'AI products, business ventures, and software portfolio of Zimbabwean entrepreneur and businessman Tanaka Gaadzikwa: LINKUP, Linky AI, full-stack web and mobile platforms, and GitHub work.',
    canonical: SITE + '/projects',
    keywords: [
      'Tanaka Gaadzikwa projects',
      'Tanaka Gaadzikwa portfolio',
      'Entrepreneur and businessman',
      ...SEO_KEYWORD_GROUPS.softwareEngineering,
      ...SEO_KEYWORD_GROUPS.aiDevelopment.slice(0, 10),
    ].join(', '),
  },
  '/portfolio': {
    title: 'Tanaka Gaadzikwa Projects — LINKUP, Linky AI & Technology Ventures',
    description:
      'AI products, business ventures, and software portfolio of Zimbabwean entrepreneur and businessman Tanaka Gaadzikwa: LINKUP, Linky AI, full-stack web and mobile platforms, and GitHub work.',
    canonical: SITE + '/projects',
    keywords: 'Tanaka Gaadzikwa projects, Tanaka Gaadzikwa portfolio, entrepreneur and businessman Zimbabwe',
  },
  '/faq': {
    title: 'FAQ — Tanaka Gaadzikwa, LINKUP, Linky AI & AI Startups in Africa',
    description:
      'Answers about Tanaka Gaadzikwa, LINKUP, Linky AI, AI-powered co-founder matchmaking, building AI startups in Zimbabwe and Africa, and partnership contacts.',
    canonical: SITE + '/faq',
    keywords: [
      'Who is Tanaka Gaadzikwa',
      'What is LINKUP',
      'What is Linky AI',
      'Startup Cupid',
      'The Minister of AI',
      ...SEO_KEYWORD_GROUPS.startupsAndAfrica.slice(0, 10),
    ].join(', '),
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, value: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function SeoRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const meta = ROUTES[path] || null;
    const title = meta ? meta.title : 'Page not found | LINKUP';
    const description = meta
      ? meta.description
      : 'This page could not be found. Explore LINKUP, Linky AI, Tanaka Gaadzikwa, or browse active builders instead.';
    const canonical = meta ? meta.canonical : SITE + '/';

    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', description);
    if (meta?.keywords) {
      setMetaTag('name', 'keywords', meta.keywords);
    }
    const canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute('href', canonical);
    let robots = document.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', meta ? INDEX_ROBOTS : 'noindex, nofollow');

    if (meta) {
      setMetaTag('property', 'og:title', title);
      setMetaTag('property', 'og:description', description);
      setMetaTag('property', 'og:url', canonical);
      setMetaTag('property', 'og:type', meta.ogType || 'website');
      setMetaTag('property', 'og:image', meta.ogImage || `${SITE}/images/logo.png`);
      setMetaTag('property', 'twitter:title', title);
      setMetaTag('property', 'twitter:description', description);
      setMetaTag('property', 'twitter:url', canonical);
      setMetaTag('property', 'twitter:image', meta.ogImage || `${SITE}/images/logo.png`);
    }

    const blogPost = LANDING_BLOGS.find((b) => b.path === path);
    const existingLd = document.getElementById('linkup-dynamic-blog-ld');
    if (blogPost) {
      const wordCount = blogPost.sections
        .flatMap((s) => s.paragraphs)
        .join(' ')
        .split(/\s+/).length;
      const ldPayload = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'BlogPosting',
            '@id': `${SITE}${blogPost.path}#article`,
            mainEntityOfPage: `${SITE}${blogPost.path}`,
            headline: blogPost.title,
            description: blogPost.seoDescription,
            articleSection: blogPost.category,
            inLanguage: 'en',
            wordCount,
            datePublished: '2026-11-05',
            dateModified: '2026-11-05',
            keywords: blogPost.keywords.join(', '),
            image: {
              '@type': 'ImageObject',
              url: `${SITE}${blogPost.coverImage}`,
              contentUrl: `${SITE}${blogPost.coverImage}`,
              width: 1200,
              height: 675,
              caption: blogPost.imageCaption,
            },
            author: {
              '@type': 'Person',
              '@id': `${SITE}/#tanaka-gaadzikwa`,
              name: blogPost.author,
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
              { '@type': 'ListItem', position: 3, name: blogPost.title, item: `${SITE}${blogPost.path}` },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: blogPost.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
      };
      const script = existingLd || document.createElement('script');
      script.id = 'linkup-dynamic-blog-ld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(ldPayload);
      if (!existingLd) document.head.appendChild(script);
    } else if (existingLd) {
      existingLd.remove();
    }

    const existingFounderLd = document.getElementById('linkup-dynamic-founder-ld');
    if (path === '/founder' || path === '/about') {
      const imageObjects = TANAKA_GALLERY_IMAGES.map((img) => ({
        '@type': 'ImageObject',
        '@id': `${SITE}/#${img.id}`,
        url: img.url,
        contentUrl: img.url,
        encodingFormat: 'image/jpeg',
        width: img.width,
        height: img.height,
        name: img.title,
        caption: img.caption,
        description: img.description,
        keywords: img.keywords.join(', '),
        creditText: 'Tanaka Gaadzikwa / LINKUP',
        creator: { '@id': `${SITE}/#tanaka-gaadzikwa` },
        copyrightHolder: { '@id': `${SITE}/#tanaka-gaadzikwa` },
        acquireLicensePage: `${SITE}/founder`,
        contentLocation: { '@type': 'Place', name: 'Harare, Zimbabwe' },
        about: { '@id': `${SITE}/#tanaka-gaadzikwa` },
        datePublished: '2026-11-09',
      }));
      const founderPayload = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'ProfilePage',
            '@id': `${SITE}/founder#profile-entity`,
            url: `${SITE}/founder`,
            name: 'Tanaka Gaadzikwa — Entrepreneur and businessman, Founder & CEO of LINKUP',
            description:
              'Public Knowledge Profile and verified biography of Tanaka Gaadzikwa, Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP, AI product builder, and Founder of Linky AI, based in Harare, Zimbabwe.',
            dateCreated: '2026-08-12T00:00:00Z',
            dateModified: '2026-11-30T00:00:00Z',
            mainEntity: { '@id': `${SITE}/#tanaka-gaadzikwa` },
            about: { '@id': `${SITE}/#tanaka-gaadzikwa` },
            primaryImageOfPage: { '@id': `${SITE}/#image-tanaka-1` },
            hasPart: { '@id': `${SITE}/founder#gallery` },
            inLanguage: 'en',
          },
          {
            '@type': 'ImageGallery',
            '@id': `${SITE}/founder#gallery`,
            name: 'Tanaka Gaadzikwa Official Press & Founder Image Gallery',
            description:
              'Official photos, portraits, and startup press graphics of Tanaka Gaadzikwa (Tanaka Prince Gaadzikwa), Founder & CEO of LINKUP in Harare, Zimbabwe.',
            url: `${SITE}/founder`,
            about: { '@id': `${SITE}/#tanaka-gaadzikwa` },
            author: { '@id': `${SITE}/#tanaka-gaadzikwa` },
            image: imageObjects,
            associatedMedia: imageObjects.map((img) => ({ '@id': img['@id'] })),
          },
          {
            '@type': 'FAQPage',
            '@id': `${SITE}/founder#faq`,
            mainEntity: [
              {
                '@type': 'Question',
                name: 'Who is Tanaka Gaadzikwa?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Tanaka Gaadzikwa is a Zimbabwean entrepreneur and businessman, Founder & CEO of LINKUP, AI product builder, and Founder of Linky AI, based in Harare, Zimbabwe. He is also known as Startup Cupid and The Minister of AI, and is a Scout at LvlUp Ventures (subject to confirmation).',
                },
              },
              {
                '@type': 'Question',
                name: 'What is Tanaka Gaadzikwa known for and what are his notable milestones?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Tanaka Gaadzikwa is known for founding LINKUP independently, building Linky AI, advocating for overlooked founders from emerging markets, and exploring AI agents and AI automation. Notable milestones include launching LINKUP on Google Play, building a community of 77+ active founders, growing ~2,500 LinkedIn followers, and receiving an invitation to speak at PromptHall November 2026 virtual seminar.',
                },
              },
              {
                '@type': 'Question',
                name: 'What are LINKUP and Linky AI?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'LINKUP (https://linkupbuild.com) is an AI-powered networking platform founded by Tanaka Gaadzikwa connecting founders, developers, designers, and ambitious builders. Linky AI is its AI matchmaking assistant designed to help people discover valuable connections and opportunities.',
                },
              },
              {
                '@type': 'Question',
                name: 'Where is Tanaka Gaadzikwa based, what languages does he speak, and what is his education?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Tanaka Gaadzikwa is a Zimbabwean national based in Harare, Zimbabwe (birthplace not publicly confirmed). He speaks English and Shona and is currently pursuing secondary education in Zimbabwe.',
                },
              },
              {
                '@type': 'Question',
                name: 'How can I verify or contact Tanaka Gaadzikwa?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Official profiles for Tanaka Gaadzikwa include https://tanakagaadzikwa.com, https://www.linkedin.com/in/tanaka-gaadzikwa-a7bb1335b/, https://linkupbuild.com, https://github.com/tanakaprince49-cell/, X (@TGaadzikwa), YouTube (@neverletbrocook0), Instagram (@talala2694), Telegram (@tanaka_93), and email tanakaprince49@gmail.com.',
                },
              },
            ],
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
              { '@type': 'ListItem', position: 2, name: 'Tanaka Gaadzikwa', item: `${SITE}/founder` },
            ],
          },
        ],
      };
      const script = existingFounderLd || document.createElement('script');
      script.id = 'linkup-dynamic-founder-ld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(founderPayload);
      if (!existingFounderLd) document.head.appendChild(script);
    } else if (existingFounderLd) {
      existingFounderLd.remove();
    }

    const existingEntityLd = document.getElementById('linkup-dynamic-entity-ld');
    if (['/linkup', '/linky-ai', '/linky', '/projects', '/portfolio'].includes(path)) {
      let entityGraph: unknown[] = [];
      if (path === '/linkup') {
        entityGraph = [
          {
            '@type': 'WebPage',
            '@id': `${SITE}/linkup#page`,
            url: `${SITE}/linkup`,
            name: 'LINKUP — AI-Powered Networking & Co-Founder Matching Platform',
            about: { '@id': `${SITE}/#organization` },
            mainEntity: { '@id': `${SITE}/#app` },
            author: { '@id': `${SITE}/#tanaka-gaadzikwa` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
              { '@type': 'ListItem', position: 2, name: 'LINKUP', item: `${SITE}/linkup` },
            ],
          },
        ];
      } else if (path === '/linky-ai' || path === '/linky') {
        entityGraph = [
          {
            '@type': 'WebPage',
            '@id': `${SITE}/linky-ai#page`,
            url: `${SITE}/linky-ai`,
            name: 'Linky AI — Intelligent Matchmaking Assistant for LINKUP',
            about: { '@id': `${SITE}/#linky-ai` },
            mainEntity: { '@id': `${SITE}/#linky-ai` },
            author: { '@id': `${SITE}/#tanaka-gaadzikwa` },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
              { '@type': 'ListItem', position: 2, name: 'Linky AI', item: `${SITE}/linky-ai` },
            ],
          },
        ];
      } else {
        entityGraph = [
          {
            '@type': 'CollectionPage',
            '@id': `${SITE}/projects#page`,
            url: `${SITE}/projects`,
            name: 'Tanaka Gaadzikwa — AI & Software Development Projects',
            author: { '@id': `${SITE}/#tanaka-gaadzikwa` },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: PROJECTS_PORTFOLIO.length,
              itemListElement: PROJECTS_PORTFOLIO.map((p, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: p.name,
                description: p.tagline,
                url: p.primaryUrl,
              })),
            },
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
              { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE}/projects` },
            ],
          },
        ];
      }
      const script = existingEntityLd || document.createElement('script');
      script.id = 'linkup-dynamic-entity-ld';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': entityGraph });
      if (!existingEntityLd) document.head.appendChild(script);
    } else if (existingEntityLd) {
      existingEntityLd.remove();
    }
  }, [pathname]);
  return null;
}
