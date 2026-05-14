'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import { createClient } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const supabase = createClient();
    const { error: err } = await supabase.auth.signInWithPassword({ email, password });
    if (err) {
      setError(err.message);
      setLoading(false);
      return;
    }
    router.replace('/admin');
    router.refresh();
  }

  return (
    <div className="container-x flex min-h-[70vh] items-center justify-center py-16">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-3xl border border-ink-100 bg-white p-8 shadow-card"
      >
        <Logo className="mb-4 h-10 w-10" />
        <h1 className="font-display text-2xl font-bold text-ink-950">Administravimas</h1>
        <p className="mt-1 text-sm text-ink-600">Prisijunkite, kad valdytumėte skelbimus.</p>

        <div className="mt-6 space-y-4">
          <div>
            <label className="label" htmlFor="email">El. paštas</label>
            <input
              id="email"
              type="email"
              required
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <div>
            <label className="label" htmlFor="password">Slaptažodis</label>
            <input
              id="password"
              type="password"
              required
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Prisijungiama…' : 'Prisijungti'}
          </button>

          <p className="text-center text-xs text-ink-500">
            Vartotojo dar nėra? Sukurkite Supabase autentifikacijos vartotoją projekto valdymo
            skydelyje.
          </p>
        </div>
      </form>
    </div>
  );
}
