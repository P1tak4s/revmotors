import Link from 'next/link';
import { Plus, Pencil, Eye, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { eur, km, cap } from '@/lib/format';
import type { Car, Inquiry } from '@/lib/types';
import { SignOutButton } from '@/components/sign-out-button';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data: user } = await supabase.auth.getUser();

  const { data: cars } = await supabase
    .from('cars')
    .select('*')
    .order('created_at', { ascending: false });

  const { data: inquiries } = await supabase
    .from('inquiries')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  const total = cars?.length ?? 0;
  const active = cars?.filter((c: Car) => c.status === 'active').length ?? 0;
  const sold = cars?.filter((c: Car) => c.status === 'sold').length ?? 0;
  const unhandled = inquiries?.filter((i: Inquiry) => !i.handled).length ?? 0;

  return (
    <div className="container-x py-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm text-ink-500">Prisijungta kaip {user.user?.email}</p>
          <h1 className="font-display text-3xl font-bold">Administravimas</h1>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/new" className="btn-primary">
            <Plus className="h-4 w-4" /> Pridėti automobilį
          </Link>
          <SignOutButton />
        </div>
      </header>

      <div className="mb-8 grid gap-4 sm:grid-cols-4">
        {[
          ['Iš viso', total],
          ['Aktyvūs', active],
          ['Parduoti', sold],
          ['Neatsakytos užklausos', unhandled],
        ].map(([label, value]) => (
          <div key={label as string} className="rounded-2xl border border-ink-100 bg-white p-5 shadow-card">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-500">{label}</p>
            <p className="mt-1 font-display text-3xl font-bold text-ink-950">{value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-ink-100 bg-white shadow-card">
        <header className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
          <h2 className="font-display text-xl font-bold">Automobiliai</h2>
        </header>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-ink-50/60 text-xs uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-6 py-3">Pavadinimas</th>
                <th className="px-6 py-3">Metai</th>
                <th className="px-6 py-3">Rida</th>
                <th className="px-6 py-3">Kaina</th>
                <th className="px-6 py-3">Būsena</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {(cars ?? []).map((c: Car) => (
                <tr key={c.id}>
                  <td className="px-6 py-3 font-semibold text-ink-900">{c.title}</td>
                  <td className="px-6 py-3 text-ink-700">{c.year}</td>
                  <td className="px-6 py-3 text-ink-700">{km(c.mileage_km)}</td>
                  <td className="px-6 py-3 font-semibold text-ink-900">{eur(c.price_eur)}</td>
                  <td className="px-6 py-3">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                        c.status === 'active'
                          ? 'bg-emerald-50 text-emerald-700'
                          : c.status === 'sold'
                            ? 'bg-ink-100 text-ink-700'
                            : c.status === 'reserved'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-ink-50 text-ink-500'
                      }`}
                    >
                      {cap(c.status)}
                    </span>
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/automobiliai/${c.slug}`}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-ink-200 hover:border-brand-400"
                        title="Peržiūrėti"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/admin/${c.id}`}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-ink-200 hover:border-brand-400"
                        title="Redaguoti"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
              {(!cars || cars.length === 0) && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-ink-500">
                    Dar nėra automobilių. <Link href="/admin/new" className="font-semibold text-brand-700">Pridėkite pirmąjį.</Link>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-ink-100 bg-white shadow-card">
        <header className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <Mail className="h-5 w-5" /> Naujausios užklausos
          </h2>
        </header>
        <ul className="divide-y divide-ink-100">
          {(inquiries ?? []).map((i: Inquiry) => (
            <li key={i.id} className="px-6 py-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-semibold text-ink-900">
                    {i.name}{' '}
                    <span className="font-normal text-ink-500">— {i.email}</span>
                  </p>
                  <p className="mt-1 text-sm text-ink-600">{i.message}</p>
                </div>
                <span className="whitespace-nowrap text-xs text-ink-500">
                  {new Date(i.created_at).toLocaleDateString('lt-LT')}
                </span>
              </div>
            </li>
          ))}
          {(!inquiries || inquiries.length === 0) && (
            <li className="px-6 py-8 text-center text-ink-500">Dar nėra užklausų.</li>
          )}
        </ul>
      </section>
    </div>
  );
}
