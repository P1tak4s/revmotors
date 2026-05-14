import Link from 'next/link';
import { Mail, Phone, MapPin } from 'lucide-react';
import { NAV, SITE, SERVICES } from '@/lib/site';
import { Logo } from './logo';

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ink-100 bg-ink-50/50">
      <div className="container-x py-14">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <Logo className="h-8 w-8" />
              <span className="font-display text-lg font-bold text-ink-950">{SITE.name}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-600">
              {SITE.description}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-500">
              Navigacija
            </h3>
            <ul className="space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-ink-700 hover:text-brand-700">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-500">
              Paslaugos
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/paslaugos#${s.slug}`}
                    className="text-sm text-ink-700 hover:text-brand-700"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-ink-500">
              Kontaktai
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={`tel:${SITE.phoneIntl}`}
                  className="flex items-center gap-2 text-ink-700 hover:text-brand-700"
                >
                  <Phone className="h-4 w-4 text-brand-600" /> {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2 text-ink-700 hover:text-brand-700"
                >
                  <Mail className="h-4 w-4 text-brand-600" /> {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-ink-700">
                <MapPin className="mt-0.5 h-4 w-4 text-brand-600" />
                <span>
                  {SITE.address.street}
                  <br />
                  {SITE.address.postalCode} {SITE.address.city}, {SITE.address.country}
                </span>
              </li>
            </ul>

            <h3 className="mb-3 mt-6 text-sm font-bold uppercase tracking-wider text-ink-500">
              Darbo laikas
            </h3>
            <ul className="space-y-1 text-sm text-ink-700">
              {SITE.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="font-medium">{h.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} {SITE.legalName}. Visos teisės saugomos.
          </p>
          <div className="flex gap-5 text-xs text-ink-500">
            <Link href="/privatumas" className="hover:text-brand-700">
              Privatumo politika
            </Link>
            <Link href="/taisykles" className="hover:text-brand-700">
              Taisyklės
            </Link>
            <Link href="/admin" className="hover:text-brand-700">
              Administravimas
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
