export const SITE = {
  name: 'RevMotors',
  legalName: 'RevMotors',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://revmotors.lt',
  description:
    'Patikimas automobilių prekybos partneris Lietuvoje. Parduodame kruopščiai atrinktus automobilius su garantija, padedame parduoti komiso pagrindu, parvežame iš užsienio pagal užsakymą.',
  tagline: 'Patikimas kelias iki kito automobilio',
  email: 'info@revmotors.lt',
  phone: '+370 600 00000',
  phoneIntl: '+37060000000',
  address: {
    street: 'Vilnius',
    city: 'Vilnius',
    postalCode: 'LT-00000',
    country: 'Lietuva',
    countryCode: 'LT',
  },
  hours: [
    { day: 'I–V', value: '09:00–18:00' },
    { day: 'VI', value: '10:00–15:00' },
    { day: 'VII', value: 'Pagal susitarimą' },
  ],
  social: {
    facebook: 'https://www.facebook.com/revmotors',
    instagram: 'https://www.instagram.com/revmotors',
  },
  locale: 'lt_LT',
  language: 'lt',
} as const;

export const NAV = [
  { href: '/', label: 'Pagrindinis' },
  { href: '/automobiliai', label: 'Automobiliai' },
  { href: '/paslaugos', label: 'Paslaugos' },
  { href: '/apie', label: 'Apie mus' },
  { href: '/kontaktai', label: 'Kontaktai' },
];

export const SERVICES = [
  {
    slug: 'pardavimas',
    title: 'Automobilių pardavimas',
    short: 'Kruopščiai atrinkti automobiliai su istorija ir garantija.',
    description:
      'Visi mūsų automobiliai prieš parduodant patikrinti pagal 100+ punktų metodiką. Pateikiame pilną aptarnavimo istoriją, suteikiame iki 12 mėnesių garantiją ir padedame finansavimo bei draudimo klausimais.',
    icon: 'car',
    points: ['100+ punktų patikra', '12 mėn. garantija', 'Lizingo bei kredito tarpininkavimas', 'Apkeitimas (Trade-in)'],
  },
  {
    slug: 'komisas',
    title: 'Pardavimas komiso pagrindu',
    short: 'Parduosime Jūsų automobilį už geriausią kainą rinkoje.',
    description:
      'Pasirūpinsime visu pardavimo procesu — nuotraukomis, skelbimų talpinimu, derybomis su pirkėjais, dokumentų tvarkymu. Jūs gaunate pinigus, kai sandoris baigtas. Be jokios rizikos.',
    icon: 'tag',
    points: ['Profesionalios nuotraukos', 'Skelbimai 10+ portalų', 'Saugus mokėjimo procesas', 'Pilnas dokumentų tvarkymas'],
  },
  {
    slug: 'parvezimas',
    title: 'Parvežimas pagal užsakymą',
    short: 'Surasime ir parvešime tikslų automobilį, kurio ieškote.',
    description:
      'Per platų partnerių tinklą Vokietijoje, Nyderlanduose ir Belgijoje surandame automobilius nuo aukcionų bei oficialių prekybininkų. Patikriname techninę būklę, atvežame, sutvarkome registraciją.',
    icon: 'truck',
    points: ['Aukcionai (Copart, IAA, Auto1)', 'Mobile.de partneriai', 'VIN istorijos patikra', 'Registracija Lietuvoje'],
  },
  {
    slug: 'saugykla',
    title: 'Automobilių saugykla',
    short: 'Saugi vidaus saugykla Jūsų automobiliui ne sezono metu.',
    description:
      'Šildoma, vaizdo stebėjimu apsaugota patalpa Vilniuje. Automobilis prijungiamas prie akumuliatoriaus palaikiklio, padangos prisukamos pagal taisykles, automobilis paruošiamas pavasariui.',
    icon: 'warehouse',
    points: ['Šildoma patalpa', '24/7 vaizdo stebėjimas', 'Mėnesinis aptarnavimas', 'Draudimas įtrauktas'],
  },
];
