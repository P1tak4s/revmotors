import type { Metadata } from 'next';
import Link from 'next/link';
import { Car, Tag, Truck, Warehouse, CircleCheck, ArrowRight } from 'lucide-react';
import { SERVICES, SITE } from '@/lib/site';
import { BreadcrumbJsonLd } from '@/components/json-ld';

export const metadata: Metadata = {
  title: 'Paslaugos — pardavimas, komisas, parvežimas, saugykla',
  description:
    'RevMotors paslaugos Vilniuje: naudotų automobilių pardavimas su garantija, pardavimas komiso pagrindu, parvežimas iš užsienio bei automobilių saugykla.',
  alternates: { canonical: `${SITE.url}/paslaugos` },
};

const ICONS = { car: Car, tag: Tag, truck: Truck, warehouse: Warehouse } as const;

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Pradžia', url: SITE.url },
          { name: 'Paslaugos', url: `${SITE.url}/paslaugos` },
        ]}
      />

      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x py-14">
          <nav className="mb-3 text-xs text-ink-500">
            <Link href="/" className="hover:text-brand-700">Pradžia</Link> /{' '}
            <span className="text-ink-700">Paslaugos</span>
          </nav>
          <h1 className="h-display">Paslaugos</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-600">
            Keturios paslaugos, kurios padengia visą jūsų automobilio kelią — nuo paieškos iki sezoninio
            saugojimo.
          </p>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="space-y-16">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon as keyof typeof ICONS] ?? Car;
            const reverse = i % 2 === 1;
            return (
              <article
                key={s.slug}
                id={s.slug}
                className="grid scroll-mt-24 gap-10 lg:grid-cols-2 lg:items-center"
              >
                <div className={reverse ? 'lg:order-2' : ''}>
                  <div className="mb-4 inline-grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="h-display !text-3xl sm:!text-4xl">{s.title}</h2>
                  <p className="mt-4 text-lg text-ink-600">{s.description}</p>
                  <ul className="mt-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-ink-800">
                        <CircleCheck className="mt-0.5 h-5 w-5 flex-none text-brand-600" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex gap-3">
                    <Link href="/kontaktai" className="btn-primary">
                      Susisiekti <ArrowRight className="h-4 w-4" />
                    </Link>
                    {s.slug === 'pardavimas' && (
                      <Link href="/automobiliai" className="btn-secondary">
                        Žiūrėti automobilius
                      </Link>
                    )}
                  </div>
                </div>
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-900 p-10 text-white ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="absolute inset-0 opacity-20 grid-pattern" aria-hidden />
                  <div className="relative flex h-full flex-col justify-between">
                    <span className="text-xs font-bold uppercase tracking-widest">
                      Paslauga {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="font-display text-3xl font-bold leading-tight sm:text-4xl">
                        {s.short}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
