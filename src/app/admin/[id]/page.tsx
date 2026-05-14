import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { CarForm } from '@/components/car-form';
import type { Car } from '@/lib/types';

export const dynamic = 'force-dynamic';

export default async function EditCarPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from('cars').select('*').eq('id', id).maybeSingle();
  if (!data) notFound();
  return (
    <div className="container-x py-10">
      <h1 className="font-display text-3xl font-bold">Redaguoti automobilį</h1>
      <p className="mt-2 text-ink-600">{(data as Car).title}</p>
      <div className="mt-8">
        <CarForm car={data as Car} />
      </div>
    </div>
  );
}
