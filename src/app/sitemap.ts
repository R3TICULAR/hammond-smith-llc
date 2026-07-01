import type { MetadataRoute } from 'next';
import siteConfig from '@/lib/siteConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl;

  return [
    { url: baseUrl, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: new Date(), priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/client-portal`, lastModified: new Date(), priority: 0.6 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), priority: 0.3 },
  ];
}
