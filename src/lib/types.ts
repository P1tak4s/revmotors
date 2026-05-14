export type CarStatus = 'active' | 'reserved' | 'sold' | 'draft';

export type Car = {
  id: string;
  slug: string;
  title: string;
  make: string;
  model: string;
  year: number;
  price_eur: number;
  mileage_km: number | null;
  fuel_type: string | null;
  transmission: string | null;
  body_type: string | null;
  drive_type: string | null;
  power_kw: number | null;
  engine_cc: number | null;
  color: string | null;
  vin: string | null;
  first_reg_date: string | null;
  doors: number | null;
  seats: number | null;
  features: string[] | null;
  description: string | null;
  status: CarStatus;
  featured: boolean;
  view_count: number;
  cover_image_url: string | null;
  image_urls: string[] | null;
  created_at: string;
  updated_at: string;
};

export type Inquiry = {
  id: string;
  car_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  source_page: string | null;
  handled: boolean;
  created_at: string;
};
