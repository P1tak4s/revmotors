export const eur = (n: number) =>
  new Intl.NumberFormat('lt-LT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(n);

export const km = (n: number | null | undefined) =>
  n == null
    ? '—'
    : new Intl.NumberFormat('lt-LT').format(n) + ' km';

export const cap = (s: string | null | undefined) =>
  !s ? '' : s.charAt(0).toUpperCase() + s.slice(1);
