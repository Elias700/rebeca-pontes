import { FAQ, SITE, WHATSAPP } from '../data/site-content';

type Json = Record<string, unknown>;

/** Remove chaves com null/undefined/arrays vazios: campo sem dado real fica fora do schema. */
function clean<T extends Json>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== null && v !== undefined && !(Array.isArray(v) && v.length === 0)),
  ) as T;
}

export function buildJsonLd(): Json {
  const base = SITE.url ?? '';
  const orgId = `${base}/#dentist`;
  const personId = `${base}/#rebeca-pontes`;
  const p = SITE.professional;
  const c = SITE.contact;
  const a = SITE.address;

  const dentist = clean({
    '@type': 'Dentist',
    '@id': orgId,
    name: SITE.name,
    slogan: SITE.signature,
    url: SITE.url,
    email: c.email,
    telephone: WHATSAPP.number ? `+${WHATSAPP.number}` : null,
    sameAs: [c.instagram.url],
    address: clean({
      '@type': 'PostalAddress',
      streetAddress: [a.place, a.room, a.street].filter(Boolean).join(', '),
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.postalCode,
      addressCountry: a.country,
    }),
    geo: a.geo ? { '@type': 'GeoCoordinates', latitude: a.geo.lat, longitude: a.geo.lng } : null,
    hasMap: a.mapsUrl,
    areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
    openingHoursSpecification: SITE.openingHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    availableService: SITE.treatments.map((t) => ({ '@type': 'MedicalProcedure', name: t.name, description: t.description })),
    employee: { '@id': personId },
  });

  const person = clean({
    '@type': 'Person',
    '@id': personId,
    name: p.name.replace('Drª. ', ''),
    honorificPrefix: 'Drª.',
    jobTitle: p.jobTitle,
    worksFor: { '@id': orgId },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidade Federal da Bahia (UFBA)' },
    identifier: { '@type': 'PropertyValue', propertyID: 'CRO-BA', value: p.cro },
    sameAs: [c.instagram.url],
  });

  const website = clean({
    '@type': 'WebSite',
    '@id': `${base}/#website`,
    name: SITE.name,
    url: SITE.url,
    inLanguage: 'pt-BR',
    publisher: { '@id': orgId },
  });

  const faq = {
    '@type': 'FAQPage',
    '@id': `${base}/#faq`,
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return { '@context': 'https://schema.org', '@graph': [dentist, person, website, faq] };
}
