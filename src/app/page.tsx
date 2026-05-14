import Link from 'next/link';
import {
  ArrowRight,
  Car,
  Tag,
  Truck,
  Warehouse,
  ShieldCheck,
  Search,
  CircleCheck,
  Star,
  Phone,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { CarCard } from '@/components/car-card';
import { SERVICES, SITE } from '@/lib/site';
import { WebsiteJsonLd, FaqJsonLd } from '@/components/json-ld';
import type { Car as CarT } from '@/lib/types';

export const revalidate = 300;

const ICONS = { car: Car, tag: Tag, truck: Truck, warehouse: Warehouse } as const;

const FAQS = [
  {
    question: 'Ar suteikiate garantiją naudotiems automobiliams?',
    answer:
      'Taip. Visiems iš RevMotors įsigytiems automobiliams suteikiame iki 12 mėnesių garantiją, dengiančią pagrindinius mazgus — variklį, pavarų dėžę bei elektroniką.',
  },
  {
    question: 'Ar galite parvežti automobilį pagal mano užsakymą?',
    answer:
      'Taip. Per partnerių tinklą Vokietijoje, Nyderlanduose ir Belgijoje surandame automobilius nuo aukcionų bei oficialių pardavėjų pagal jūsų parametrus — markę, modelį, biudžetą ir komplektaciją.',
  },
  {
    question: 'Ar priimate seną automobilį į apkeitimą (Trade-in)?',
    answer:
      'Taip. Atvykite į mūsų aikštelę Vilniuje arba atsiųskite nuotraukas ir VIN — per 24 valandas pateiksime apkeitimo pasiūlymą.',
  },
  {
    question: 'Kaip vyksta pardavimas komiso pagrindu?',
    answer:
      'Pasirūpiname viskuo — profesionaliomis nuotraukomis, skelbimais pagrindiniuose portaluose, derybomis su pirkėjais ir saugiu pinigų bei dokumentų tvarkymu. Pinigus gaunate, kai sandoris baigtas.',
  },
];

export default async function HomePage() {
  let featured: CarT[] = [];
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from('cars')
      .select('*')
      .eq('status', 'active')
      .eq('featured', true)
      .order('created_at', { ascending: false })
      .limit(6);
    featured = (data as CarT[]) ?? [];
  } catch {
    /* env not yet wired — render without listings */
  }

  return (
    <>
      <WebsiteJsonLd />
      <FaqJsonLd items={FAQS} />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 to-white">
        <div className="absolute inset-0 grid-pattern opacity-50" aria-hidden />
        <div className="container-x relative pt-16 pb-20 sm:pt-24 sm:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">Automobilių prekybos partneris Lietuvoje</span>
            <h1 className="h-display mt-4 text-balance">
              Patikimas kelias <span className="text-brand-600">iki kito automobilio</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-600">
              Parduodame kruopščiai atrinktus automobilius su garantija, padedame jums parduoti
              komiso pagrindu ir parvežame tikslų automobilį iš užsienio pagal jūsų užsakymą.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href="/automobiliai" className="btn-primary">
                <Search className="h-4 w-4" /> Žiūrėti automobilius
              </Link>
              <Link href="/paslaugos#parvezimas" className="btn-secondary">
                Užsakyti parvežimą <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Trust strip */}
            <div className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { v: '500+', l: 'Parduotų automobilių' },
                { v: '12 mėn.', l: 'Garantija' },
                { v: '4.9 / 5', l: 'Klientų vertinimas' },
                { v: '24 val.', l: 'Atsakome į užklausą' },
              ].map((s) => (
                <div
                  key={s.l}
                  className="rounded-2xl border border-brand-100 bg-white/70 p-4 backdrop-blur"
                >
                  <div className="font-display text-2xl font-bold text-brand-700">{s.v}</div>
                  <div className="mt-1 text-xs font-medium text-ink-600">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-x py-20" id="paslaugos">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Mūsų paslaugos</span>
          <h2 className="h-display mt-3 text-balance">
            Viskas po vienu stogu — nuo paieškos iki perdavimo
          </h2>
          <p className="mt-4 text-lg text-ink-600">
            Pasirinkite jums tinkančią paslaugą. Visada gausite skaidrų procesą, sąžiningą kainą ir
            profesionalų aptarnavimą.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => {
            const Icon = ICONS[s.icon as keyof typeof ICONS] ?? Car;
            return (
              <Link
                key={s.slug}
                href={`/paslaugos#${s.slug}`}
                className="group flex flex-col rounded-2xl border border-ink-100 bg-white p-6 transition hover:border-brand-200 hover:shadow-card"
              >
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-ink-950">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Sužinoti daugiau <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED CARS */}
      {featured.length > 0 && (
        <section className="container-x py-12">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <span className="eyebrow">Šiuo metu parduodame</span>
              <h2 className="h-display mt-3">Rekomenduojami automobiliai</h2>
            </div>
            <Link href="/automobiliai" className="btn-ghost hidden sm:inline-flex">
              Visi automobiliai <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
          <div className="mt-8 flex justify-center sm:hidden">
            <Link href="/automobiliai" className="btn-secondary">
              Visi automobiliai <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {/* WHY US */}
      <section className="bg-ink-50/60 py-20">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="eyebrow">Kodėl pasirinkti RevMotors</span>
              <h2 className="h-display mt-3">Skaidrumas, kuriuo galite pasitikėti</h2>
              <p className="mt-4 text-lg text-ink-600">
                Patyrę specialistai patikrina kiekvieną automobilį pagal 100+ punktų metodiką —
                techninę istoriją, kėbulą, mazgų būklę ir realų nuvažiavimą.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  ['Patikrinta istorija', 'CarVertical, Carfax ir Mobile.de patikros įtrauktos į kainą.'],
                  ['Garantija', 'Iki 12 mėnesių garantija pagrindiniams mazgams.'],
                  ['Lizingo partneriai', 'Bendradarbiaujame su SB Lizingu, Citadele ir Swedbank.'],
                  ['Skaidri kaina', 'Jokių paslėptų mokesčių. Kaina = kaina.'],
                ].map(([title, body]) => (
                  <li key={title} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 flex-none text-brand-600" />
                    <div>
                      <h3 className="font-semibold text-ink-950">{title}</h3>
                      <p className="text-sm text-ink-600">{body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/apie" className="btn-secondary">
                  Apie mus
                </Link>
                <a href={`tel:${SITE.phoneIntl}`} className="btn-primary">
                  <Phone className="h-4 w-4" /> Skambinti dabar
                </a>
              </div>
            </div>

            {/* Testimonials */}
            <div className="grid gap-4">
              {[
                {
                  name: 'Tomas K.',
                  city: 'Vilnius',
                  body: 'Pirkome BMW X3. Aikštelėje aiški kaina, sąžiningas pristatymas, dokumentus sutvarkė greičiau, nei tikėjomės.',
                },
                {
                  name: 'Eglė P.',
                  city: 'Kaunas',
                  body: 'Pardavinėjau Volvo komiso pagrindu — patys pakeitė nuotraukas, atsakydavo į skambučius. Gavau geriausią kainą rinkoje.',
                },
                {
                  name: 'Mantas R.',
                  city: 'Klaipėda',
                  body: 'Parvežė Audi Q5 iš Vokietijos. VIN istorija, transportavimas ir registracija — visu procesu pasirūpino patys.',
                },
              ].map((t) => (
                <figure
                  key={t.name}
                  className="rounded-2xl border border-ink-100 bg-white p-6 shadow-card"
                >
                  <div className="mb-3 flex gap-0.5 text-brand-500">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-brand-500" />
                    ))}
                  </div>
                  <blockquote className="text-ink-800">„{t.body}"</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-ink-600">
                    {t.name}, <span className="font-normal">{t.city}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="container-x py-20">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">Pirkimo procesas</span>
          <h2 className="h-display mt-3">Keturi paprasti žingsniai</h2>
        </div>
        <ol className="grid gap-6 md:grid-cols-4">
          {[
            ['01', 'Pasirinkimas', 'Pasirinkite automobilį iš mūsų aikštelės arba užsakykite parvežimą.'],
            ['02', 'Patikra', 'Atliekame techninę patikrą ir parodome pilną automobilio istoriją.'],
            ['03', 'Finansavimas', 'Padedame su lizingu, kreditu ir KASKO draudimu.'],
            ['04', 'Perdavimas', 'Sutvarkome dokumentus, registraciją ir perduodame raktus.'],
          ].map(([n, title, body]) => (
            <li
              key={n}
              className="relative rounded-2xl border border-ink-100 bg-white p-6 shadow-card"
            >
              <span className="font-display text-3xl font-bold text-brand-300">{n}</span>
              <h3 className="mt-2 text-lg font-bold text-ink-950">{title}</h3>
              <p className="mt-2 text-sm text-ink-600">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <section className="container-x pb-20">
        <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-8 py-14 text-white sm:px-16">
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'radial-gradient(circle at 80% 10%, white 0, transparent 35%), radial-gradient(circle at 20% 90%, white 0, transparent 30%)',
            }}
            aria-hidden
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                Susisiekite
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                Ieškote tikslaus automobilio? Mes jį surasime.
              </h2>
              <p className="mt-4 text-brand-50">
                Pasakykite, ko jums reikia — markę, modelį, biudžetą — o likusiu pasirūpinsime mes.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <Link href="/kontaktai" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50">
                Pateikti užklausą
              </Link>
              <a
                href={`tel:${SITE.phoneIntl}`}
                className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <Phone className="mr-2 inline-block h-4 w-4" /> {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x pb-20">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="eyebrow">Dažniausi klausimai</span>
          <h2 className="h-display mt-3">Trumpi atsakymai</h2>
        </div>
        <div className="mx-auto max-w-3xl divide-y divide-ink-100 rounded-2xl border border-ink-100 bg-white">
          {FAQS.map((f) => (
            <details key={f.question} className="group p-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-ink-950">{f.question}</h3>
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-brand-50 text-brand-700 transition group-open:rotate-45">
                  <ShieldCheck className="hidden h-4 w-4" />
                  <span className="text-xl font-light">+</span>
                </span>
              </summary>
              <p className="mt-3 text-ink-600">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
