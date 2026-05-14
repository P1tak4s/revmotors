import type { Metadata } from 'next';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { CarCard } from '@/components/car-card';
import { BreadcrumbJsonLd } from '@/components/json-ld';
import { SITE } from '@/lib/site';
import type { Car } from '@/lib/types';

export const revalidate = 120;

export const metadata: Metadata = {
  title: 'Parduodami automobiliai',
  description:
    'Naudoti automobiliai su garantija ir patikrinta istorija. BMW, Audi, Mercedes-Benz, Volvo, Tesla, Porsche ir kiti — Vilnius, RevMotors.',
  alternates: { canonical: `${SITE.url}/automobiliai` },
};

type SP = { make?: string; fuel?: string; min?: string; max?: string; sort?: string };

export default async function ListingsPage({
  searchParams,
}: {
  searchParams: Promise<SP>;
}) {
  const sp = await searchParams;
  let cars: Car[] = [];
  let makes: string[] = [];

  try {
    const supabase = await createClient();
    let q = supabase.from('cars').select('*').eq('status', 'active');
    if (sp.make) q = q.eq('make', sp.make);
    if (sp.fuel) q = q.eq('fuel_type', sp.fuel);
    if (sp.min) q = q.gte('price_eur', Number(sp.min));
    if (sp.max) q = q.lte('price_eur', Number(sp.max));

    const sort = sp.sort || 'newest';
    if (sort === 'price-asc') q = q.order('price_eur', { ascending: true });
    else if (sort === 'price-desc') q = q.order('price_eur', { ascending: false });
    else if (sort === 'year-desc') q = q.order('year', { ascending: false });
    else q = q.order('created_at', { ascending: false });

    const { data } = await q;
    cars = (data as Car[]) ?? [];

    const { data: allMakes } = await supabase
      .from('cars')
      .select('make')
      .eq('status', 'active');
    makes = Array.from(new Set((allMakes ?? []).map((r: { make: string }) => r.make))).sort();
  } catch {
    /* not yet wired */
  }

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Pradžia', url: SITE.url },
          { name: 'Automobiliai', url: `${SITE.url}/automobiliai` },
        ]}
      />

      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x py-12 sm:py-16">
          <nav className="mb-4 text-xs text-ink-500" aria-label="breadcrumb">
            <Link href="/" className="hover:text-brand-700">
              Pradžia
            </Link>{' '}
            / <span className="text-ink-700">Automobiliai</span>
          </nav>
          <h1 className="h-display">Parduodami automobiliai</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-600">
            Visi automobiliai patikrinti pagal 100+ punktų metodiką, su garantija ir pilna istorija.
          </p>
        </div>
      </section>

      <section className="container-x py-10">
        {/* Filters */}
        <form
          method="GET"
          className="mb-8 grid gap-3 rounded-2xl border border-ink-100 bg-white p-4 shadow-card sm:grid-cols-2 lg:grid-cols-6"
        >
          <div>
            <label className="label" htmlFor="make">
              Markė
            </label>
            <select id="make" name="make" defaultValue={sp.make || ''} className="input">
              <option value="">Visos</option>
              {makes.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="fuel">
              Kuras
            </label>
            <select id="fuel" name="fuel" defaultValue={sp.fuel || ''} className="input">
              <option value="">Bet koks</option>
              <option value="benzinas">Benzinas</option>
              <option value="dyzelinas">Dyzelinas</option>
              <option value="hibridas">Hibridas</option>
              <option value="plug-in hibridas">Plug-in hibridas</option>
              <option value="elektra">Elektra</option>
              <option value="dujos">Dujos</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="min">
              Min. kaina €
            </label>
            <input
              id="min"
              name="min"
              type="number"
              inputMode="numeric"
              min={0}
              defaultValue={sp.min || ''}
              className="input"
              placeholder="0"
            />
          </div>
          <div>
            <label className="label" htmlFor="max">
              Maks. kaina €
            </label>
            <input
              id="max"
              name="max"
              type="number"
              inputMode="numeric"
              min={0}
              defaultValue={sp.max || ''}
              className="input"
              placeholder="100000"
            />
          </div>
          <div>
            <label className="label" htmlFor="sort">
              Rikiavimas
            </label>
            <select id="sort" name="sort" defaultValue={sp.sort || 'newest'} className="input">
              <option value="newest">Naujausi</option>
              <option value="price-asc">Kaina: nuo mažiausios</option>
              <option value="price-desc">Kaina: nuo didžiausios</option>
              <option value="year-desc">Metai: nuo naujausių</option>
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button type="submit" className="btn-primary w-full">
              Filtruoti
            </button>
            <Link href="/automobiliai" className="btn-secondary !px-4">
              Išvalyti
            </Link>
          </div>
        </form>

        <p className="mb-6 text-sm text-ink-500">
          Rasta <span className="font-semibold text-ink-900">{cars.length}</span> automobiliai
        </p>

        {cars.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/50 p-12 text-center">
            <h2 className="text-lg font-semibold text-ink-900">
              Nė vieno automobilio nerasta su pasirinktais filtrais
            </h2>
            <p className="mt-2 text-ink-600">
              Pakeiskite filtrus arba <Link href="/kontaktai" className="font-semibold text-brand-700">susisiekite</Link>, ir mes parvešime jūsų ieškomą automobilį.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
