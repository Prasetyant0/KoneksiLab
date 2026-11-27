import type { MetadataRoute } from 'next';
import { business } from '../data/business';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!business.siteUrl) return [];
  return [{ url: business.siteUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 }];
}
