'use client';

import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

type Props = {
  carId?: string;
  carTitle?: string;
  sourcePage?: string;
  variant?: 'compact' | 'full';
};

export function CarInquiryForm({ carId, carTitle, sourcePage, variant = 'compact' }: Props) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string>('');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('sending');
    setError('');
    const form = new FormData(e.currentTarget);
    const payload = {
      car_id: carId ?? null,
      name: String(form.get('name') || '').trim(),
      email: String(form.get('email') || '').trim(),
      phone: String(form.get('phone') || '').trim() || null,
      message:
        String(form.get('message') || '').trim() ||
        (carTitle ? `Domina automobilis: ${carTitle}` : 'Užklausa iš svetainės'),
      source_page: sourcePage || (typeof window !== 'undefined' ? window.location.pathname : null),
    };
    try {
      const supabase = createClient();
      const { error: err } = await supabase.from('inquiries').insert(payload);
      if (err) throw err;
      setState('sent');
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setState('error');
      setError(err instanceof Error ? err.message : 'Įvyko klaida. Bandykite dar kartą.');
    }
  }

  if (state === 'sent') {
    return (
      <div className="mt-4 rounded-2xl bg-emerald-50 p-5 text-center">
        <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-600" />
        <p className="mt-2 font-semibold text-emerald-900">Užklausa išsiųsta!</p>
        <p className="mt-1 text-sm text-emerald-800">
          Susisieksime per 24 valandas darbo dienomis.
        </p>
      </div>
    );
  }

  const compact = variant === 'compact';

  return (
    <form onSubmit={onSubmit} className="mt-4 space-y-3">
      <div>
        <label className="label" htmlFor="name">Vardas</label>
        <input id="name" name="name" type="text" required className="input" placeholder="Jūsų vardas" />
      </div>
      <div className={compact ? '' : 'grid gap-3 sm:grid-cols-2'}>
        <div>
          <label className="label" htmlFor="email">El. paštas</label>
          <input id="email" name="email" type="email" required className="input" placeholder="jus@email.lt" />
        </div>
        <div>
          <label className="label" htmlFor="phone">Telefonas</label>
          <input id="phone" name="phone" type="tel" className="input" placeholder="+370 6XX XXXXX" />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="message">Žinutė</label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 3 : 5}
          className="input resize-none"
          defaultValue={carTitle ? `Sveiki, domina automobilis ${carTitle}. Norėčiau gauti daugiau informacijos.` : ''}
        />
      </div>
      {state === 'error' && (
        <p className="text-sm text-rose-600">{error || 'Įvyko klaida. Bandykite dar kartą.'}</p>
      )}
      <button type="submit" disabled={state === 'sending'} className="btn-primary w-full">
        {state === 'sending' ? 'Siunčiama…' : 'Siųsti užklausą'}
      </button>
      <p className="text-center text-xs text-ink-500">
        Spausdami sutinkate su <a href="/privatumas" className="underline">privatumo politika</a>.
      </p>
    </form>
  );
}
