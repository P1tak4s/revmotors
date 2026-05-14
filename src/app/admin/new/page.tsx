import { CarForm } from '@/components/car-form';

export const dynamic = 'force-dynamic';

export default function NewCarPage() {
  return (
    <div className="container-x py-10">
      <h1 className="font-display text-3xl font-bold">Pridėti automobilį</h1>
      <p className="mt-2 text-ink-600">Užpildykite skelbimo informaciją. Reikalingi laukai pažymėti *.</p>
      <div className="mt-8">
        <CarForm />
      </div>
    </div>
  );
}
