import Link from 'next/link';
import Image from 'next/image';
import { Gauge, Calendar, Fuel, Cog } from 'lucide-react';
import { eur, km, cap } from '@/lib/format';
import type { Car } from '@/lib/types';

const PLACEHOLDER =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect fill="%23dbeafe" width="800" height="500"/><text x="50%" y="50%" font-family="Inter, sans-serif" font-size="36" fill="%231e40af" text-anchor="middle" dominant-baseline="middle">RevMotors</text></svg>';

export function CarCard({ car }: { car: Car }) {
  const img = car.cover_image_url || car.image_urls?.[0] || PLACEHOLDER;
  return (
    <Link
      href={`/automobiliai/${car.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-card transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-hover"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-50">
        <Image
          src={img}
          alt={car.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        {car.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
            Rekomenduojama
          </span>
        )}
        {car.status === 'reserved' && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white">
            Rezervuota
          </span>
        )}
        {car.status === 'sold' && (
          <span className="absolute left-3 top-3 rounded-full bg-ink-700 px-3 py-1 text-xs font-bold text-white">
            Parduota
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-tight text-ink-950 group-hover:text-brand-700">
          {car.title}
        </h3>
        <p className="mt-1 text-sm text-ink-500">
          {car.make} • {car.model}
        </p>

        <ul className="mt-4 grid grid-cols-2 gap-2 text-xs text-ink-600">
          <li className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-brand-600" /> {car.year} m.
          </li>
          <li className="flex items-center gap-1.5">
            <Gauge className="h-3.5 w-3.5 text-brand-600" /> {km(car.mileage_km)}
          </li>
          <li className="flex items-center gap-1.5">
            <Fuel className="h-3.5 w-3.5 text-brand-600" /> {cap(car.fuel_type)}
          </li>
          <li className="flex items-center gap-1.5">
            <Cog className="h-3.5 w-3.5 text-brand-600" /> {cap(car.transmission)}
          </li>
        </ul>

        <div className="mt-5 flex items-end justify-between border-t border-ink-100 pt-4">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-ink-500">Kaina</span>
            <p className="font-display text-2xl font-bold text-ink-950">{eur(car.price_eur)}</p>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
            Plačiau →
          </span>
        </div>
      </div>
    </Link>
  );
}
