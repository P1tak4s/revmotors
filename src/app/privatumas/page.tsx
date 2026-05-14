import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privatumo politika',
  description: 'RevMotors privatumo politika ir asmens duomenų tvarkymo principai.',
  alternates: { canonical: `${SITE.url}/privatumas` },
};

export default function PrivacyPage() {
  return (
    <article className="container-x prose prose-slate max-w-3xl py-12">
      <h1 className="h-display !text-4xl">Privatumo politika</h1>
      <p className="text-sm text-ink-500">Paskutinį kartą atnaujinta: {new Date().getFullYear()}-01-01</p>

      <h2 className="mt-8 text-xl font-bold">1. Duomenų valdytojas</h2>
      <p>
        {SITE.legalName}, adresas: {SITE.address.street}, {SITE.address.postalCode} {SITE.address.city},
        el. paštas: {SITE.email}.
      </p>

      <h2 className="mt-6 text-xl font-bold">2. Kokius duomenis renkame</h2>
      <ul className="list-disc pl-5">
        <li>Kontaktinę informaciją (vardas, el. paštas, telefonas) — kai pateikiate užklausą.</li>
        <li>Užklausos turinį ir aplankytą puslapį.</li>
        <li>Slapukų informaciją (svetainės veikimui ir analizei).</li>
      </ul>

      <h2 className="mt-6 text-xl font-bold">3. Kaip naudojame duomenis</h2>
      <p>
        Duomenis naudojame tik tam, kad atsakytume į jūsų užklausą, pateiktume pasiūlymus dėl
        automobilio ir gerintume svetainės kokybę. Duomenų neperduodame trečiosioms šalims,
        išskyrus įstatymų reikalaujamus atvejus.
      </p>

      <h2 className="mt-6 text-xl font-bold">4. Saugojimo terminas</h2>
      <p>Duomenis saugome ne ilgiau, nei to reikia paslaugos teikimui — paprastai iki 2 metų.</p>

      <h2 className="mt-6 text-xl font-bold">5. Jūsų teisės</h2>
      <p>
        Pagal BDAR turite teisę susipažinti su savo duomenimis, juos taisyti, ištrinti arba apriboti
        tvarkymą. Užklausas siųskite el. paštu {SITE.email}.
      </p>
    </article>
  );
}
