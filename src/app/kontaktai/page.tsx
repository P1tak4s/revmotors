import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { SITE } from '@/lib/site';
import { BreadcrumbJsonLd } from '@/components/json-ld';
import { CarInquiryForm } from '@/components/inquiry-form';

export const metadata: Metadata = {
  title: 'Kontaktai',
  description: `Susisiekite su ${SITE.name} — adresas: ${SITE.address.city}, ${SITE.address.country}. Telefonas: ${SITE.phone}, el. paštas: ${SITE.email}.`,
  alternates: { canonical: `${SITE.url}/kontaktai` },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Pradžia', url: SITE.url },
          { name: 'Kontaktai', url: `${SITE.url}/kontaktai` },
        ]}
      />

      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x py-14">
          <nav className="mb-3 text-xs text-ink-500">
            <Link href="/" className="hover:text-brand-700">Pradžia</Link> /{' '}
            <span className="text-ink-700">Kontaktai</span>
          </nav>
          <h1 className="h-display">Susisiekite</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-600">
            Atvykite į aikštelę, paskambinkite ar parašykite užklausą — atsakome per 24 valandas
            darbo dienomis.
          </p>
        </div>
      </section>

      <section className="container-x py-12">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            {[
              { icon: Phone, label: 'Telefonas', value: SITE.phone, href: `tel:${SITE.phoneIntl}` },
              { icon: Mail, label: 'El. paštas', value: SITE.email, href: `mailto:${SITE.email}` },
              {
                icon: MapPin,
                label: 'Adresas',
                value: `${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.city}`,
              },
            ].map((c) => (
              <div key={c.label} className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
                <c.icon className="h-6 w-6 text-brand-600" />
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-ink-500">
                  {c.label}
                </p>
                {c.href ? (
                  <a
                    href={c.href}
                    className="mt-1 block text-lg font-semibold text-ink-950 hover:text-brand-700"
                  >
                    {c.value}
                  </a>
                ) : (
                  <p className="mt-1 text-lg font-semibold text-ink-950">{c.value}</p>
                )}
              </div>
            ))}

            <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card">
              <Clock className="h-6 w-6 text-brand-600" />
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-ink-500">Darbo laikas</p>
              <ul className="mt-3 space-y-1.5 text-sm">
                {SITE.hours.map((h) => (
                  <li key={h.day} className="flex justify-between text-ink-700">
                    <span>{h.day}</span>
                    <span className="font-semibold text-ink-950">{h.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-ink-100 bg-white p-7 shadow-card">
              <h2 className="font-display text-2xl font-bold text-ink-950">Parašykite mums</h2>
              <p className="mt-1 text-ink-600">
                Užpildykite formą ir mes susisieksime per 24 valandas.
              </p>
              <CarInquiryForm variant="full" sourcePage="/kontaktai" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-x pb-16">
        <div className="overflow-hidden rounded-3xl border border-ink-100">
          <iframe
            title="RevMotors žemėlapis"
            src="https://www.openstreetmap.org/export/embed.html?bbox=25.20%2C54.62%2C25.36%2C54.74&layer=mapnik"
            className="h-80 w-full"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}
