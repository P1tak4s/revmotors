import type { Metadata } from 'next';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Naudojimosi taisyklės',
  description: 'RevMotors svetainės naudojimosi taisyklės.',
  alternates: { canonical: `${SITE.url}/taisykles` },
};

export default function TermsPage() {
  return (
    <article className="container-x prose prose-slate max-w-3xl py-12">
      <h1 className="h-display !text-4xl">Naudojimosi taisyklės</h1>
      <p className="text-sm text-ink-500">Paskutinį kartą atnaujinta: {new Date().getFullYear()}-01-01</p>
      <h2 className="mt-8 text-xl font-bold">1. Bendrosios nuostatos</h2>
      <p>
        Šios taisyklės reglamentuoja {SITE.name} svetainės naudojimą. Naudodamiesi svetaine sutinkate
        su žemiau pateiktomis sąlygomis.
      </p>
      <h2 className="mt-6 text-xl font-bold">2. Skelbimų informacija</h2>
      <p>
        Visa svetainėje pateikta informacija apie automobilius yra informacinio pobūdžio.
        Galutinė automobilio kaina ir komplektacija patvirtinama pasirašant pirkimo sutartį.
      </p>
      <h2 className="mt-6 text-xl font-bold">3. Atsakomybės ribojimas</h2>
      <p>
        {SITE.name} neatsako už techninius svetainės sutrikimus ar trumpalaikius prieigos
        praradimus. Stengiamės užtikrinti aukščiausią paslaugos kokybę visą laiką.
      </p>
    </article>
  );
}
