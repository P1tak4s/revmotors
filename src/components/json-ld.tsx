import { SITE } from '@/lib/site';
import type { Car } from '@/lib/types';

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'AutoDealer',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: SITE.url,
    logo: `${SITE.url}/logo.png`,
    image: `${SITE.url}/og-image.png`,
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phoneIntl,
    priceRange: '€€-€€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.countryCode,
    },
    areaServed: { '@type': 'Country', name: 'Lithuania' },
    sameAs: [SITE.social.facebook, SITE.social.instagram].filter(Boolean),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '10:00',
        closes: '15:00',
      },
    ],
  };
  return <JsonLd data={data} />;
}

export function WebsiteJsonLd() {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        url: SITE.url,
        name: SITE.name,
        inLanguage: 'lt-LT',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE.url}/automobiliai?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((it, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: it.name,
          item: it.url,
        })),
      }}
    />
  );
}

export function CarJsonLd({ car }: { car: Car }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Car',
    name: car.title,
    description: car.description || `${car.make} ${car.model} ${car.year}`,
    brand: { '@type': 'Brand', name: car.make },
    model: car.model,
    vehicleModelDate: String(car.year),
    productionDate: String(car.year),
    bodyType: car.body_type || undefined,
    fuelType: car.fuel_type || undefined,
    vehicleTransmission: car.transmission || undefined,
    driveWheelConfiguration: car.drive_type || undefined,
    color: car.color || undefined,
    vehicleIdentificationNumber: car.vin || undefined,
    numberOfDoors: car.doors || undefined,
    seatingCapacity: car.seats || undefined,
    mileageFromOdometer: car.mileage_km
      ? { '@type': 'QuantitativeValue', value: car.mileage_km, unitCode: 'KMT' }
      : undefined,
    vehicleEngine: car.engine_cc
      ? {
          '@type': 'EngineSpecification',
          engineDisplacement: { '@type': 'QuantitativeValue', value: car.engine_cc, unitCode: 'CMQ' },
          enginePower: car.power_kw
            ? { '@type': 'QuantitativeValue', value: car.power_kw, unitCode: 'KWT' }
            : undefined,
        }
      : undefined,
    image: car.image_urls?.length ? car.image_urls : [car.cover_image_url].filter(Boolean),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      price: car.price_eur,
      availability:
        car.status === 'active'
          ? 'https://schema.org/InStock'
          : car.status === 'sold'
            ? 'https://schema.org/SoldOut'
            : 'https://schema.org/LimitedAvailability',
      seller: { '@type': 'AutoDealer', name: SITE.name, url: SITE.url },
      url: `${SITE.url}/automobiliai/${car.slug}`,
    },
  };
  return <JsonLd data={data} />;
}

export function FaqJsonLd({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((q) => ({
          '@type': 'Question',
          name: q.question,
          acceptedAnswer: { '@type': 'Answer', text: q.answer },
        })),
      }}
    />
  );
}
