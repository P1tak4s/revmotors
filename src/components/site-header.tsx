'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { NAV, SITE } from '@/lib/site';
import { Logo } from './logo';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-ink-100 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="container-x flex h-16 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${SITE.name} pradžia`}>
          <Logo className="h-8 w-8" />
          <span className="font-display text-lg font-bold tracking-tight text-ink-950">
            {SITE.name}
          </span>
        </Link>

        <nav aria-label="Pagrindinė navigacija" className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-50 hover:text-ink-950"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${SITE.phoneIntl}`}
            className="flex items-center gap-2 text-sm font-semibold text-ink-900 transition hover:text-brand-700"
          >
            <Phone className="h-4 w-4 text-brand-600" />
            {SITE.phone}
          </a>
          <Link href="/automobiliai" className="btn-primary">
            Žiūrėti automobilius
          </Link>
        </div>

        <button
          aria-label={open ? 'Uždaryti meniu' : 'Atidaryti meniu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full border border-ink-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink-100 md:hidden">
          <nav className="container-x flex flex-col gap-1 py-4" aria-label="Mobili navigacija">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-ink-800 hover:bg-ink-50"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-ink-100 pt-3">
              <a href={`tel:${SITE.phoneIntl}`} className="btn-secondary">
                <Phone className="h-4 w-4" /> {SITE.phone}
              </a>
              <Link href="/automobiliai" className="btn-primary" onClick={() => setOpen(false)}>
                Žiūrėti automobilius
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
