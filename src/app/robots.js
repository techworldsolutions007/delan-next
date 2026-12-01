const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://delan.in';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        // Private, dynamic, or non-indexable routes
        disallow: [
          '/account/',
          '/api/',
          '/search',
          '/_next/',
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
