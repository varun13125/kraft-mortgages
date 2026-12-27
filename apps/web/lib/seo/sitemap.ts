import type { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.kraftmortgages.ca';

// Homepage - highest priority
const HOMEPAGE = {
  url: '',
  priority: 1.0,
  changeFrequency: 'daily' as const,
};

// Service Hubs - high priority landing pages
const SERVICE_HUBS = [
  {
    url: '/residential',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/construction',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/commercial',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/equity-lending',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/private-lending',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/business-funding',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
];

// Main calculators index
const CALCULATOR_INDEX = [
  {
    url: '/calculators',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
];

// Core calculators (under /calculators)
const CORE_CALCULATORS = [
  {
    url: '/calculators/affordability',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/payment',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/pre-approval',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/renewal',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/self-employed',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/investment',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/construction-pro',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/mortgage-penalty',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/closing-costs',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/first-time-home-buyer',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/land-transfer-tax',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/mortgage-qualifier',
    priority: 0.9,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/port-vs-break',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/refinance-cashout',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/reverse-mortgage',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/a-vs-equity',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/b-vs-equity',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/self-employed-a-vs-b',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/refinance-vs-heloc-vs-second',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/rent-vs-buy',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/rate-comparison',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/extra-payments',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/debt-service-ratio',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/down-payment',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/cmhc-insurance',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/required-income',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/amortization',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/refinance-break-even',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/calculators/bc-speculation-tax',
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  },
  // Canonical stress-test URL (2026-10 round 2): the next.config.mjs redirect that
  // shadowed this page was removed, and /residential/calculators/stress-test now
  // redirects here instead — so the residential URL is no longer listed.
  {
    url: '/calculators/stress-test',
    priority: 0.85,
    changeFrequency: 'weekly' as const,
  },
];

// MLI Select info pages — each sets its own canonical + metadata (verified 2026-10-13).
// /mli is NOT listed: it canonicalises to /mli-select.
const MLI_SELECT_INFO_PAGES = [
  'overview',
  'benefits',
  'scoring',
  'eligibility',
  'application-process',
  'compare-programs',
  'faq',
].map((slug) => ({ url: `/mli-select/${slug}`, priority: 0.75, changeFrequency: 'monthly' as const }));

// MLI Select calculators (index + 9 tools; each has its own canonical)
const MLI_SELECT_CALCULATORS = [
  { url: '/mli-select/calculators/deal-sizer', priority: 0.85, changeFrequency: 'weekly' as const },
  {
    url: '/mli-select/calculators',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select/calculators/amortization',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select/calculators/break-even',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select/calculators/dscr',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select/calculators/eligibility-checklist',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select/calculators/max-loan',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select/calculators/points',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select/calculators/premium',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select/calculators/rent-cap',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/mli-select/calculators/scenario-compare',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
];

// Equity lending calculators
const EQUITY_LENDING_CALCULATORS = [
  {
    url: '/equity-lending/calculators/debt-consolidation',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/equity-lending/calculators/heloc',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/equity-lending/calculators/home-equity',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
];

// Construction calculators
const CONSTRUCTION_CALCULATORS = [
  {
    url: '/construction/calculators/budget',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/construction/calculators/construction-draw',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/construction/calculators/cost-to-complete',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/construction/calculators/progressive-draw',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/construction/calculators/builder-program',
    priority: 0.8,
    changeFrequency: 'weekly' as const,
  },
];

// Commercial calculators
const COMMERCIAL_CALCULATORS = [
  {
    url: '/commercial/calculators/cap-rate',
    priority: 0.75,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/commercial/calculators/cash-flow',
    priority: 0.75,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/commercial/calculators/noi-analysis',
    priority: 0.75,
    changeFrequency: 'weekly' as const,
  },
  {
    url: '/commercial/calculators/refinance',
    priority: 0.75,
    changeFrequency: 'weekly' as const,
  },
];

// Residential calculators.
// /residential/calculators/stress-test is NOT listed: it redirects to the canonical
// /calculators/stress-test (listed in CORE_CALCULATORS). Sitemaps must only contain
// final, non-redirecting URLs.
const RESIDENTIAL_CALCULATORS: { url: string; priority: number; changeFrequency: 'weekly' }[] = [];

// Private lending calculators
const PRIVATE_LENDING_CALCULATORS = [
  {
    url: '/private-lending/calculators/alternative-income',
    priority: 0.75,
    changeFrequency: 'weekly' as const,
  },
];

// Location pages — all 19 served cities. Must stay in sync with the static
// mortgage-broker-{city} routes under app/(site).
const LOCATION_PAGES = [
  'surrey', 'vancouver', 'burnaby', 'richmond', 'coquitlam', 'langley',
  'kelowna', 'kamloops', 'abbotsford', 'nanaimo', 'victoria',
  'calgary', 'edmonton', 'red-deer', 'lethbridge', 'airdrie',
  'toronto', 'ottawa', 'windsor',
].map((c) => ({ url: `/mortgage-broker-${c}`, priority: 0.7, changeFrequency: 'monthly' as const }));

// Info pages
const INFO_PAGES = [
  {
    url: '/about',
    priority: 0.5,
    changeFrequency: 'monthly' as const,
  },
  {
    url: '/contact',
    priority: 0.5,
    changeFrequency: 'monthly' as const,
  },
  {
    url: '/privacy',
    priority: 0.5,
    changeFrequency: 'yearly' as const,
  },
  {
    url: '/terms',
    priority: 0.5,
    changeFrequency: 'yearly' as const,
  },
  {
    url: '/rates',
    priority: 0.8,
    changeFrequency: 'daily' as const,
  },
  {
    url: '/compliance-security',
    priority: 0.5,
    changeFrequency: 'yearly' as const,
  },
  // Pre-qualification funnel (has its own canonical/metadata in qualify/layout.tsx).
  {
    url: '/qualify',
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  },
  // /learn is an "under construction" stub (noindex) — re-add once it has content.
  // /provinces/*, /old-design, /varun are noindex — intentionally not listed.
];

export interface BlogPost {
  slug: string;
  publishedAt: Date;
  updatedAt?: Date;
}

/**
 * Superseded, duplicate, or hash-suffixed Firestore blog slugs that permanently
 * redirect (308) in next.config.mjs to their canonical article or calculator.
 * Must NEVER be emitted in sitemap.xml or listed on /blog to prevent Google
 * Search Console "Page with redirect" and "Crawled - currently not indexed"
 * cannibalization.
 */
export const REDIRECTED_BLOG_SLUGS: Record<string, string> = {
  'private-mortgage-bc-spring-2026': '/blog/private-mortgage-bc',
  'b-lending-bc-complete-guide-spring-2026': '/blog/b-lending-bc-alternative-mortgage-guide-2026',
  'how-to-use-a-loan-calculator-in-canada-c53054ed': '/calculators/payment',
  'self-employed-mortgage-bc-banks-say-no-31a8332f': '/blog/self-employed-mortgage-bc-2026-guide',
  'mortgage-broker-vs-bank-bc-7e4502a0': '/blog/mortgage-broker-surrey-vs-big-banks-which-is-better-for-your-complex-financing',
  'mortgage-affordability-calculator-canada-9f22c158': '/calculators/affordability',
  'heloc-vs-refinance-bc-2026': '/blog/heloc-vs-refinance-bc-2026-guide',
  'calgary-mortgage-broker-guide-2026-rates-rules-how-to-get-the-best-deal': '/blog/calgary-mortgage-broker-guide-2026',
  'mortgage-refinance-guide-bc-when-why-and-how-to-refinance-your-home-in-2026': '/blog/mortgage-refinance-guide-bc-2026',
  'best-surrey-neighbourhoods-first-time-buyers-spring-2026': '/blog/best-surrey-neighbourhoods-first-time-buyers-2026',
  'first-time-home-buyer-guide-surrey-bc-2026': '/blog/first-time-home-buyer-bc-2026-guide',
  'mli-select-program-changes-explained-in-under-3-minutes-how-bc-developers-can-save-200000-in-2026': '/blog/how-we-saved-client-200k-mli-select-guide',
  'the-ultimate-guide-to-mli-select-savings-how-developers-can-save-200k-in-2026': '/blog/how-we-saved-client-200k-mli-select-guide',
  '5-steps-to-navigating-2026s-tightened-self-employed-lending-rules': '/blog/self-employed-mortgage-bc-2026-guide',
};

const HASH_SUFFIX_SLUG_RE = /-[0-9a-f]{8}$/i;

export function isRedirectedOrDuplicateBlogSlug(slug: string): boolean {
  if (!slug) return true;
  const clean = slug.trim().replace(/^\/+|\/+$/g, '');
  return Boolean(REDIRECTED_BLOG_SLUGS[clean] || HASH_SUFFIX_SLUG_RE.test(clean));
}

export function generateSitemap(blogPosts: BlogPost[] = []): MetadataRoute.Sitemap {
  const currentDate = new Date();
  const canonicalBlogPosts = blogPosts.filter((p) => p && !isRedirectedOrDuplicateBlogSlug(p.slug));

  // Combine all static pages
  const staticPages = [
    HOMEPAGE,
    ...SERVICE_HUBS,
    ...CALCULATOR_INDEX,
    ...CORE_CALCULATORS,
    ...MLI_SELECT_INFO_PAGES,
    ...MLI_SELECT_CALCULATORS,
    ...EQUITY_LENDING_CALCULATORS,
    ...CONSTRUCTION_CALCULATORS,
    ...COMMERCIAL_CALCULATORS,
    ...RESIDENTIAL_CALCULATORS,
    ...PRIVATE_LENDING_CALCULATORS,
    ...LOCATION_PAGES,
    ...INFO_PAGES,
  ];

  // Generate URLs for static pages.
  // No `lastModified` here: stamping every static page with "now" on each
  // regeneration is inaccurate and teaches crawlers to ignore <lastmod>.
  // (Blog posts below carry their real published/updated dates.)
  const staticUrls = staticPages.map((page) => ({
    url: `${SITE_URL}${page.url}`,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  // Blog index lastmod = newest post date (falls back to now when there are no posts).
  const newestPostTime = canonicalBlogPosts.reduce((max, p) => {
    const t = new Date(p.updatedAt || p.publishedAt).getTime();
    return Number.isFinite(t) && t > max ? t : max;
  }, 0);

  // Blog index and posts
  const blogUrls = [
    {
      url: `${SITE_URL}/blog`,
      lastModified: newestPostTime ? new Date(newestPostTime) : currentDate,
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    ...canonicalBlogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt || post.publishedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];

  return [...staticUrls, ...blogUrls];
}

// Generate XML sitemap string (for custom implementation if needed)
export function generateXMLSitemap(blogPosts: BlogPost[] = []): string {
  const urls = generateSitemap(blogPosts);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${url.url}</loc>
    <lastmod>${url.lastModified instanceof Date ? url.lastModified.toISOString() : new Date(url.lastModified || new Date()).toISOString()}</lastmod>
    <changefreq>${url.changeFrequency}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return xml;
}

/**
 * @deprecated Unused — the live robots.txt is generated by app/robots.ts (single
 * PRIVATE_PATHS list shared with the AI-bot groups). Kept only for reference; do
 * not wire this up (it was the source of a `Disallow: /_next/*` rule, which would
 * block Google from fetching CSS/JS and break rendering-based indexing).
 */
export function generateRobotsTxt(): string {
  return `# Kraft Mortgages - Robots.txt
User-agent: *
Allow: /

# Allow access to all service hubs
Allow: /residential
Allow: /construction
Allow: /commercial
Allow: /equity-lending
Allow: /private-lending
Allow: /mli-select

# Allow access to all calculator pages
Allow: /calculators
Allow: /calculators/*
Allow: /mli-select/calculators/*
Allow: /equity-lending/calculators/*
Allow: /construction/calculators/*
Allow: /commercial/calculators/*
Allow: /residential/calculators/*
Allow: /private-lending/calculators/*

# Allow access to blog
Allow: /blog
Allow: /blog/*

# Allow location and province pages
Allow: /mortgage-broker-*
Allow: /provinces/*

# Disallow admin and API routes
Disallow: /admin/*
Disallow: /api/*

# Sitemap location
Sitemap: ${SITE_URL}/sitemap.xml

# Crawl delay
Crawl-delay: 1`;
}
