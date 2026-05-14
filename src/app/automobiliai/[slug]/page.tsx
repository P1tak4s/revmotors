import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Calendar, Gauge, Fuel, Cog, Palette, Hash, Car as CarIcon,
  CircleCheck, Phone, Mail, ShieldCheck,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { CarJsonLd, BreadcrumbJsonLd } from '@/components/json-ld';
import { eur, km, cap } from '@/lib/format';
import { SITE } from '@/lib/site';
import type { Car } from '@/lib/types';
import { CarInquiryForm } from '@/components/inquiry-form';

export const revalidate = 300;

async function getCar(slug: string): Promise<Car | null> {
  try {
    const supabase = await createClient();
    const { data } = await supabase.from('cars').select('*').eq('slug', slug).maybeSingle();
    return (data as Car) ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = await getCar(slug);
  if (!car) return { title: 'Automobilis nerastas' };

  const title = `${car.title} — ${eur(car.price_eur)}`;
  const desc =
    car.description?.slice(0, 160) ||
    `${car.make} ${car.model} ${car.year} m., ${km(car.mileage_km)}, ${cap(car.fuel_type)}. ${SITE.name} — patikimi automobiliai su garantija.`;
  const image = car.cover_image_url || car.image_urls?.[0] || '/og-image.png';

  return {
    title,
    description: desc,
    alternates: { canonical: `${SITE.url}/automobiliai/${car.slug}` },
    openGraph: {
      title,
      description: desc,
      url: `${SITE.url}/automobiliai/${car.slug}`,
      type: 'website',
      images: [{ url: image, width: 1200, height: 800, alt: car.title }],
    },
    twitter: { card: 'summary_large_image', title, description: desc, images: [image] },
  };
}

const PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000"><rect fill="%23dbeafe" width="1600" height="1000"/><text x="50%" y="50%" font-family="Inter,sans-serif" font-size="72" fill="%231e40af" text-anchor="middle" dominant-baseline="middle">RevMotors</text></svg>';

export default async function CarPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const car = await getCar(slug);
  if (!car) notFound();

  const images = car.image_urls?.length
    ? car.image_urls
    : car.cover_image_url
      ? [car.cover_image_url]
      : [PLACEHOLDER];

  const specs = [
    { icon: Calendar, label: 'Metai', value: `${car.year} m.` },
    { icon: Gauge, label: 'Rida', value: km(car.mileage_km) },
    { icon: Fuel, label: 'Kuras', value: cap(car.fuel_type) || '—' },
    { icon: Cog, label: 'Pavarų dėžė', value: cap(car.transmission) || '—' },
    { icon: CarIcon, label: 'Kėbulas', value: cap(car.body_type) || '—' },
    { icon: Cog, label: 'Pavara', value: cap(car.drive_type) || '—' },
    { icon: Palette, label: 'Spalva', value: car.color || '—' },
    {
      icon: Cog,
      label: 'Galia',
      value: car.power_kw ? `${car.power_kw} kW (${Math.round(car.power_kw * 1.36)} AG)` : '—',
    },
    { icon: Cog, label: 'Variklis', value: car.engine_cc ? `${car.engine_cc} cm³` : '—' },
    { icon: Hash, label: 'VIN', value: car.vin || '—' },
  ];

  return (
    <>
      <CarJsonLd car={car} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Pradžia', url: SITE.url },
          { name: 'Automobiliai', url: `${SITE.url}/automobiliai` },
          { name: car.title, url: `${SITE.url}/automobiliai/${car.slug}` },
        ]}
      />

      <div className="container-x pt-8">
        <nav className="text-xs text-ink-500" aria-label="breadcrumb">
          <Link href="/" className="hover:text-brand-700">Pradžia</Link>{' / '}
          <Link href="/automobiliai" className="hover:text-brand-700">Automobiliai</Link>{' / '}
          <span className="text-ink-700">{car.title}</span>
        </nav>
      </div>

      <article className="container-x grid gap-10 py-8 lg:grid-cols-3">
        {/* Gallery + spec */}
        <div className="lg:col-span-2">
          <div className="overflow-hidden rounded-3xl bg-ink-50">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={images[0]}
                alt={car.title}
                fill
                priority
                sizes="(min-width: 1024px) 66vw, 100vw"
                className="object-cover"
              />
            </div>
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2 p-2">
                {images.slice(1, 5).map((src, i) => (
                  <div key={i} className="relative aspect-square overflow-hidden rounded-xl">
                    <Image
                      src={src}
                      alt={`${car.title} — nuotrauka ${i + 2}`}
                      fill
                      sizes="20vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-8 rounded-3xl border border-ink-100 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-ink-950">Techninės specifikacijos</h2>
            <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {specs.map((s) => (
                <div key={s.label} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 flex-none place-items-center rounded-lg bg-brand-50 text-brand-700">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <div>
                    <dt className="text-xs text-ink-500">{s.label}</dt>
                    <dd className="text-sm font-semibold text-ink-900">{s.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {car.description && (
            <div className="mt-6 rounded-3xl border border-ink-100 bg-white p-6">
              <h2 className="font-display text-xl font-bold text-ink-950">Aprašymas</h2>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-ink-700">
                {car.description}
              </p>
            </div>
          )}

          {car.features && car.features.length > 0 && (
            <div className="mt-6 rounded-3xl border border-ink-100 bg-white p-6">
              <h2 className="font-display text-xl font-bold text-ink-950">Komplektacija</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {car.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink-700">
                    <CircleCheck className="h-4 w-4 text-brand-600" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sticky sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
            <div className="flex items-center gap-2">
              {car.featured && <span className="pill">Rekomenduojama</span>}
              <span className="pill">{car.year} m.</span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold text-ink-950">{car.title}</h1>
            <p className="mt-1 text-ink-500">{car.make} • {car.model}</p>

            <p className="mt-5 text-xs uppercase tracking-wider text-ink-500">Kaina</p>
            <p className="font-display text-4xl font-bold text-brand-700">{eur(car.price_eur)}</p>
            <p className="mt-1 text-xs text-ink-500">Su PVM. Galimas lizingas.</p>

            <div className="mt-6 space-y-2">
              <a href={`tel:${SITE.phoneIntl}`} className="btn-primary w-full">
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}?subject=Užklausa: ${car.title}`} className="btn-secondary w-full">
                <Mail className="h-4 w-4" /> Rašyti laišką
              </a>
            </div>

            <div className="mt-6 rounded-2xl bg-brand-50/60 p-4">
              <h3 className="flex items-center gap-2 text-sm font-bold text-brand-900">
                <ShieldCheck className="h-4 w-4" /> Įtraukta į kainą
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-brand-900/80">
                <li>• 12 mėn. garantija</li>
                <li>• Patikrinta techninė istorija</li>
                <li>• Apsikeitimas (Trade-in)</li>
                <li>• Lizingo tarpininkavimas</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-ink-100 bg-white p-6 shadow-card">
            <h3 className="font-display text-lg font-bold text-ink-950">Užklausa dėl automobilio</h3>
            <p className="mt-1 text-sm text-ink-600">Atsakome per 24 valandas.</p>
            <CarInquiryForm carId={car.id} carTitle={car.title} />
          </div>
        </aside>
      </article>
    </>
  );
}
