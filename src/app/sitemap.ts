import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { createClient } from '@/lib/supabase/server';

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, changeFrequency: 'daily', priority: 1.0 },
    { url: `${SITE.url}/automobiliai`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE.url}/paslaugos`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE.url}/apie`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE.url}/kontaktai`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE.url}/privatumas`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE.url}/taisykles`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('cars')
      .select('slug, updated_at')
      .in('status', ['active', 'reserved']);

    const carRoutes: MetadataRoute.Sitemap = (data ?? []).map((c: { slug: string; updated_at: string }) => ({
      url: `${SITE.url}/automobiliai/${c.slug}`,
      lastModified: new Date(c.updated_at),
      changeFrequency: 'weekly',
      priority: 0.7,
    }));
    return [...staticRoutes, ...carRoutes];
  } catch {
    return staticRoutes;
  }
}
