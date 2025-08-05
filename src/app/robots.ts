import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'; // Fallback for local dev

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Disallow specific paths if needed, e.g., admin areas or private content
      // disallow: ['/admin/', '/private/'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
