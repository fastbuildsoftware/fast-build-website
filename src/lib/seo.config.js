import { businessHours } from '@/lib/business';

/** Production site URL — set VITE_SITE_URL in .env.local (no trailing slash). */
export const siteUrl = (
  import.meta.env.VITE_SITE_URL || 'https://fastbuildinc.com'
).replace(/\/$/, '');

export const siteName = 'Fast Build Inc.';
export const siteTagline = 'Residential & Commercial Construction';
export const defaultDescription =
  'Fast Build Inc. is a licensed general contractor serving New York and surrounding areas. Residential homes, commercial build-outs, camp construction, and renovations — built fast and built right.';

export const business = {
  name: siteName,
  legalName: 'Fast Build Inc.',
  telephone: '+1-845-774-5616',
  email: 'estimates@fastbuildinc.com',
  address: {
    street: '35 Lake Street',
    city: 'Liberty',
    region: 'NY',
    postalCode: '12754',
    country: 'US',
  },
  geo: {
    latitude: 41.7976,
    longitude: -74.7463,
  },
  areaServed: [
    'New York State',
    'Hudson Valley, NY',
    'Catskills Region, NY',
    'Northeastern United States',
  ],
  priceRange: '$$',
  services: [
    'Residential Construction',
    'Multifamily Development',
    'Commercial Construction',
    'Camp Build-Outs',
    'Renovations',
    'Project Management',
    'Permits & Certificate of Occupancy',
    'Property & Investment Analysis',
  ],
};

const defaultImage = `${siteUrl}/images/hero.png`;

export const routes = {
  '/': {
    title: `${siteName} | ${siteTagline} | New York`,
    description: defaultDescription,
    keywords:
      'general contractor New York, residential construction NY, commercial construction Hudson Valley, Fast Build Inc, camp build-out contractor',
    image: defaultImage,
    breadcrumbs: [{ name: 'Home', path: '/' }],
  },
  '/services': {
    title: `Construction Services | ${siteName}`,
    description:
      'Residential construction, commercial build-outs, camp projects, and renovations across New York and surrounding regions. Licensed general contractor with fast, quality delivery.',
    keywords:
      'commercial construction NY, residential contractor New York, camp build-out contractor, renovation contractor Hudson Valley',
    image: `${siteUrl}/images/residential.png`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ],
  },
  '/about': {
    title: `About Us | ${siteName}`,
    description:
      'Fast Build Inc. was founded by builder Abraham Mizrahi. We handle your project from start to finish: planning, permits, construction, and the Certificate of Occupancy, all the way to move-in.',
    keywords:
      'about Fast Build Inc, Abraham Mizrahi, New York general contractor, permits and certificate of occupancy, multifamily builder NY, custom home builder',
    image: `${siteUrl}/images/about-hero.png`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  '/contact': {
    title: `Contact & Free Quote | ${siteName}`,
    description:
      'Request a free construction quote from Fast Build Inc. Call (845) 774-5616 or submit our contact form. Mon–Fri 8am–5pm. Serving clients across New York and surrounding areas.',
    keywords:
      'construction quote New York, contact Fast Build, general contractor phone NY',
    image: `${siteUrl}/images/logo.png`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  '/privacy-policy': {
    title: `Privacy Policy | ${siteName}`,
    description:
      'Fast Build Inc. privacy policy: what information we collect, how we use it, SMS communications consent, and third-party sharing practices.',
    keywords: 'Fast Build privacy policy, SMS consent, data collection',
    image: `${siteUrl}/images/logo.png`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy-policy' },
    ],
  },
  '/terms-of-service': {
    title: `Terms of Service | ${siteName}`,
    description:
      'Fast Build Inc. terms of service: user responsibilities, construction services offered, SMS messaging terms, and website use.',
    keywords: 'Fast Build terms of service, SMS terms, construction contractor terms',
    image: `${siteUrl}/images/logo.png`,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/terms-of-service' },
    ],
  },
};

export function getSEOForPath(pathname) {
  return routes[pathname] ?? {
    title: `Page Not Found | ${siteName}`,
    description: 'The page you requested could not be found on Fast Build Inc.',
    keywords: 'Fast Build Inc',
    image: `${siteUrl}/images/logo.png`,
    noindex: true,
    breadcrumbs: [{ name: 'Home', path: '/' }],
  };
}

function parseHours(hoursStr) {
  const match = hoursStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)\s*–\s*(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;
  const to24 = (h, m, ap) => {
    let hour = parseInt(h, 10);
    if (ap.toUpperCase() === 'PM' && hour !== 12) hour += 12;
    if (ap.toUpperCase() === 'AM' && hour === 12) hour = 0;
    return `${String(hour).padStart(2, '0')}:${m}`;
  };
  return {
    opens: to24(match[1], match[2], match[3]),
    closes: to24(match[4], match[5], match[6]),
  };
}

function expandDays(daysStr) {
  const dayOrder = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayMap = {
    Mon: 'https://schema.org/Monday',
    Tue: 'https://schema.org/Tuesday',
    Wed: 'https://schema.org/Wednesday',
    Thu: 'https://schema.org/Thursday',
    Fri: 'https://schema.org/Friday',
    Sat: 'https://schema.org/Saturday',
    Sun: 'https://schema.org/Sunday',
  };

  const range = daysStr.match(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s*[–-]\s*(Mon|Tue|Wed|Thu|Fri|Sat|Sun)$/);
  if (range) {
    const start = dayOrder.indexOf(range[1]);
    const end = dayOrder.indexOf(range[2]);
    return dayOrder.slice(start, end + 1).map((d) => dayMap[d]);
  }

  const single = dayOrder.find((d) => daysStr.trim() === d);
  return single ? [dayMap[single]] : [];
}

export function buildOpeningHoursSpecification() {
  return businessHours
    .filter((h) => h.hours !== 'Closed')
    .map((h) => {
      const parsed = parseHours(h.hours);
      if (!parsed) return null;
      const dayOfWeek = expandDays(h.days);
      if (!dayOfWeek.length) return null;
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek,
        opens: parsed.opens,
        closes: parsed.closes,
      };
    })
    .filter(Boolean);
}

export function buildLocalBusinessSchema() {
  const { address, geo } = business;
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': `${siteUrl}/#organization`,
    name: business.name,
    legalName: business.legalName,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: [`${siteUrl}/images/hero.png`, `${siteUrl}/images/logo.png`],
    telephone: business.telephone,
    email: business.email,
    priceRange: business.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: geo.latitude,
      longitude: geo.longitude,
    },
    areaServed: business.areaServed.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
    openingHoursSpecification: buildOpeningHoursSpecification(),
    sameAs: [],
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: siteName,
    description: defaultDescription,
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: 'en-US',
  };
}

export function buildBreadcrumbSchema(breadcrumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${siteUrl}${crumb.path}`,
    })),
  };
}

export function buildServicesSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Fast Build Construction Services',
    itemListElement: business.services.map((name, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: business.areaServed,
      },
    })),
  };
}

export function buildJsonLdForPath(pathname, breadcrumbs) {
  const graphs = [buildLocalBusinessSchema(), buildWebSiteSchema(), buildBreadcrumbSchema(breadcrumbs)];
  if (pathname === '/services') {
    graphs.push(buildServicesSchema());
  }
  return graphs;
}
