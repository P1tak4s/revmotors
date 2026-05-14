import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Award, Users, Wrench } from 'lucide-react';
import { SITE } from '@/lib/site';
import { BreadcrumbJsonLd } from '@/components/json-ld';

export const metadata: Metadata = {
  title: 'Apie mus',
  description:
    'RevMotors — patikimas automobilių prekybos partneris Vilniuje. Mūsų istorija, vertybės ir komanda.',
  alternates: { canonical: `${SITE.url}/apie` },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: 'Pradžia', url: SITE.url },
          { name: 'Apie mus', url: `${SITE.url}/apie` },
        ]}
      />
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="container-x py-14">
          <nav className="mb-3 text-xs text-ink-500">
            <Link href="/" className="hover:text-brand-700">Pradžia</Link> /{' '}
            <span className="text-ink-700">Apie mus</span>
          </nav>
          <h1 className="h-display max-w-3xl">Patikimas partneris kiekvienam automobilio žingsniui</h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-600">
            RevMotors — Vilniuje veikianti automobilių prekybos bendrovė, jungianti tris pagrindines
            paslaugas: pardavimą, parvežimą iš užsienio ir sezoninę saugyklą.
          </p>
        </div>
      </section>

      <section className="container-x py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="h-display !text-3xl">Mūsų istorija</h2>
            <div className="mt-5 space-y-4 text-ink-700">
              <p>
                Pradėjome dirbti su nedidele aikštele Vilniuje ir aiškia idėja — automobilių
                pardavimas neturi būti rizika. Šiandien turime platų partnerių tinklą Vokietijoje,
                Nyderlanduose ir Belgijoje, savo techninę bazę ir saugomą saugyklą.
              </p>
              <p>
                Per metus mūsų rankose praeina šimtai automobilių — nuo šeimyninių miniven iki
                premium klasės SUV ir elektromobilių. Kiekvienas iš jų prieš pardavimą atlieka
                tą pačią 100+ punktų patikrą.
              </p>
              <p>
                Mūsų klientai grįžta — apie 38% sandorių sudaroma su pakartotinai apsilankančiais
                pirkėjais. Tai yra pasitikėjimo matas, kurį vertiname labiau už bet kokį reklamos
                šūkį.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 self-start">
            {[
              { icon: ShieldCheck, label: '12 mėn.', sub: 'Garantija' },
              { icon: Award, label: '500+', sub: 'Parduotų automobilių' },
              { icon: Users, label: '4.9 / 5', sub: 'Klientų vertinimas' },
              { icon: Wrench, label: '100+', sub: 'Patikros punktų' },
            ].map((s) => (
              <div
                key={s.sub}
                className="rounded-2xl border border-ink-100 bg-white p-6 text-center shadow-card"
              >
                <s.icon className="mx-auto h-8 w-8 text-brand-600" />
                <p className="mt-3 font-display text-2xl font-bold text-ink-950">{s.label}</p>
                <p className="text-xs font-medium text-ink-500">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-50/60 py-16">
        <div className="container-x">
          <h2 className="h-display !text-3xl text-center">Mūsų vertybės</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              ['Skaidrumas', 'Aiški kaina, pilna automobilio istorija. Niekada nemokama pirkimo kainos.'],
              ['Atsakomybė', 'Garantija ir aptarnavimas po pardavimo. Esame čia, kai jūs grįžtate.'],
              ['Profesionalumas', 'Mūsų mechanikai dirba pagal griežtas patikros procedūras kiekvienam automobiliui.'],
            ].map(([title, body]) => (
              <div key={title} className="rounded-2xl border border-ink-100 bg-white p-7 shadow-card">
                <h3 className="font-display text-xl font-bold text-ink-950">{title}</h3>
                <p className="mt-3 text-ink-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
