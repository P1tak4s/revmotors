'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Trash2, Upload, X } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { Car } from '@/lib/types';

type Props = { car?: Car };

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

export function CarForm({ car }: Props) {
  const router = useRouter();
  const supabase = createClient();
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState<string[]>(car?.image_urls ?? []);
  const [cover, setCover] = useState<string>(car?.cover_image_url ?? '');

  async function uploadFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError('');
    const uploaded: string[] = [];
    for (const file of Array.from(files)) {
      const ext = file.name.split('.').pop();
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from('car-images')
        .upload(path, file, { cacheControl: '3600', upsert: false });
      if (upErr) {
        setError(upErr.message);
        continue;
      }
      const { data } = supabase.storage.from('car-images').getPublicUrl(path);
      uploaded.push(data.publicUrl);
    }
    const next = [...images, ...uploaded];
    setImages(next);
    if (!cover && next[0]) setCover(next[0]);
    setUploading(false);
  }

  function removeImage(url: string) {
    setImages((prev) => prev.filter((u) => u !== url));
    if (cover === url) setCover(images.find((u) => u !== url) || '');
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError('');
    const form = new FormData(e.currentTarget);
    const data: Partial<Car> = {
      title: String(form.get('title') || '').trim(),
      slug: String(form.get('slug') || '').trim() || slugify(String(form.get('title') || '')),
      make: String(form.get('make') || '').trim(),
      model: String(form.get('model') || '').trim(),
      year: Number(form.get('year')),
      price_eur: Number(form.get('price_eur')),
      mileage_km: form.get('mileage_km') ? Number(form.get('mileage_km')) : null,
      fuel_type: (String(form.get('fuel_type') || '') || null) as Car['fuel_type'],
      transmission: (String(form.get('transmission') || '') || null) as Car['transmission'],
      body_type: String(form.get('body_type') || '') || null,
      drive_type: (String(form.get('drive_type') || '') || null) as Car['drive_type'],
      power_kw: form.get('power_kw') ? Number(form.get('power_kw')) : null,
      engine_cc: form.get('engine_cc') ? Number(form.get('engine_cc')) : null,
      color: String(form.get('color') || '') || null,
      vin: String(form.get('vin') || '') || null,
      doors: form.get('doors') ? Number(form.get('doors')) : null,
      seats: form.get('seats') ? Number(form.get('seats')) : null,
      features: String(form.get('features') || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description: String(form.get('description') || '') || null,
      status: String(form.get('status') || 'active') as Car['status'],
      featured: form.get('featured') === 'on',
      cover_image_url: cover || images[0] || null,
      image_urls: images,
    };

    const { error: err } = car
      ? await supabase.from('cars').update(data).eq('id', car.id)
      : await supabase.from('cars').insert(data);

    if (err) {
      setError(err.message);
      setSaving(false);
      return;
    }
    router.push('/admin');
    router.refresh();
  }

  async function onDelete() {
    if (!car || !confirm('Tikrai ištrinti šį automobilį?')) return;
    setDeleting(true);
    const { error: err } = await supabase.from('cars').delete().eq('id', car.id);
    if (err) {
      setError(err.message);
      setDeleting(false);
      return;
    }
    router.push('/admin');
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {error && (
        <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800">{error}</div>
      )}

      <div className="grid gap-4 rounded-2xl border border-ink-100 bg-white p-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="label">Pavadinimas *</label>
          <input name="title" required defaultValue={car?.title} className="input" />
        </div>
        <div>
          <label className="label">Slug (URL)</label>
          <input name="slug" defaultValue={car?.slug} className="input" placeholder="auto generuojama" />
        </div>
        <div>
          <label className="label">Būsena</label>
          <select name="status" defaultValue={car?.status ?? 'active'} className="input">
            <option value="active">Aktyvi</option>
            <option value="reserved">Rezervuota</option>
            <option value="sold">Parduota</option>
            <option value="draft">Juodraštis</option>
          </select>
        </div>
        <div>
          <label className="label">Markė *</label>
          <input name="make" required defaultValue={car?.make} className="input" />
        </div>
        <div>
          <label className="label">Modelis *</label>
          <input name="model" required defaultValue={car?.model} className="input" />
        </div>
        <div>
          <label className="label">Metai *</label>
          <input type="number" name="year" required min={1950} max={2100} defaultValue={car?.year} className="input" />
        </div>
        <div>
          <label className="label">Kaina € *</label>
          <input type="number" name="price_eur" required min={0} defaultValue={car?.price_eur} className="input" />
        </div>
        <div>
          <label className="label">Rida (km)</label>
          <input type="number" name="mileage_km" min={0} defaultValue={car?.mileage_km ?? ''} className="input" />
        </div>
        <div>
          <label className="label">Kuras</label>
          <select name="fuel_type" defaultValue={car?.fuel_type ?? ''} className="input">
            <option value="">Pasirinkti</option>
            {['benzinas','dyzelinas','hibridas','plug-in hibridas','elektra','dujos'].map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label">Pavarų dėžė</label>
          <select name="transmission" defaultValue={car?.transmission ?? ''} className="input">
            <option value="">Pasirinkti</option>
            <option value="mechaninė">Mechaninė</option>
            <option value="automatinė">Automatinė</option>
          </select>
        </div>
        <div>
          <label className="label">Kėbulas</label>
          <input name="body_type" defaultValue={car?.body_type ?? ''} className="input" placeholder="sedanas, visureigis…" />
        </div>
        <div>
          <label className="label">Pavara</label>
          <select name="drive_type" defaultValue={car?.drive_type ?? ''} className="input">
            <option value="">Pasirinkti</option>
            <option value="priekinis">Priekinis</option>
            <option value="galinis">Galinis</option>
            <option value="visi varantieji">Visi varantieji</option>
          </select>
        </div>
        <div>
          <label className="label">Galia (kW)</label>
          <input type="number" name="power_kw" defaultValue={car?.power_kw ?? ''} className="input" />
        </div>
        <div>
          <label className="label">Variklis (cm³)</label>
          <input type="number" name="engine_cc" defaultValue={car?.engine_cc ?? ''} className="input" />
        </div>
        <div>
          <label className="label">Spalva</label>
          <input name="color" defaultValue={car?.color ?? ''} className="input" />
        </div>
        <div>
          <label className="label">VIN</label>
          <input name="vin" defaultValue={car?.vin ?? ''} className="input" />
        </div>
        <div>
          <label className="label">Durys</label>
          <input type="number" name="doors" defaultValue={car?.doors ?? ''} className="input" />
        </div>
        <div>
          <label className="label">Sėdimos vietos</label>
          <input type="number" name="seats" defaultValue={car?.seats ?? ''} className="input" />
        </div>
        <div className="sm:col-span-2">
          <label className="label">Komplektacija (kableliais atskirta)</label>
          <input
            name="features"
            defaultValue={car?.features?.join(', ') ?? ''}
            className="input"
            placeholder="Oda, panoraminis stogas, navigacija…"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label">Aprašymas</label>
          <textarea
            name="description"
            rows={6}
            defaultValue={car?.description ?? ''}
            className="input resize-y"
          />
        </div>
        <label className="sm:col-span-2 flex items-center gap-2">
          <input
            type="checkbox"
            name="featured"
            defaultChecked={car?.featured}
            className="h-4 w-4 rounded border-ink-300 text-brand-600 focus:ring-brand-500"
          />
          <span className="text-sm font-medium">Rodyti pradžios puslapyje (Rekomenduojama)</span>
        </label>
      </div>

      {/* Images */}
      <div className="rounded-2xl border border-ink-100 bg-white p-6">
        <h3 className="font-display text-lg font-bold">Nuotraukos</h3>
        <p className="mt-1 text-sm text-ink-600">Spauskite ant nuotraukos, kad pažymėtumėte kaip pagrindinę.</p>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((url) => (
            <div
              key={url}
              className={`relative aspect-square overflow-hidden rounded-xl border-2 transition ${
                cover === url ? 'border-brand-600 ring-2 ring-brand-200' : 'border-ink-100'
              }`}
            >
              <button
                type="button"
                onClick={() => setCover(url)}
                className="absolute inset-0"
                aria-label="Pažymėti kaip pagrindinę"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt="" className="h-full w-full object-cover" />
              </button>
              <button
                type="button"
                onClick={() => removeImage(url)}
                className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-rose-600 shadow"
                aria-label="Pašalinti nuotrauką"
              >
                <X className="h-4 w-4" />
              </button>
              {cover === url && (
                <span className="absolute bottom-1.5 left-1.5 rounded-full bg-brand-600 px-2 py-0.5 text-[10px] font-bold text-white">
                  PAGRINDINĖ
                </span>
              )}
            </div>
          ))}
          <label className="grid aspect-square cursor-pointer place-items-center rounded-xl border-2 border-dashed border-ink-200 text-ink-500 hover:border-brand-400 hover:text-brand-700">
            <div className="text-center">
              <Upload className="mx-auto h-6 w-6" />
              <span className="mt-1 block text-xs">{uploading ? 'Įkeliama…' : 'Pridėti'}</span>
            </div>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => uploadFiles(e.target.files)}
            />
          </label>
        </div>
      </div>

      <div className="flex flex-wrap justify-between gap-3">
        {car && (
          <button
            type="button"
            onClick={onDelete}
            disabled={deleting}
            className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-6 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-50"
          >
            <Trash2 className="h-4 w-4" /> {deleting ? 'Trinama…' : 'Ištrinti'}
          </button>
        )}
        <button type="submit" disabled={saving} className="btn-primary ml-auto">
          <Save className="h-4 w-4" /> {saving ? 'Saugoma…' : car ? 'Atnaujinti' : 'Sukurti'}
        </button>
      </div>
    </form>
  );
}
