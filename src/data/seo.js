// SEO settings for every page: titles, descriptions, social previews and structured data.
// Set VITE_SITE_URL in .env to the domain the site is published on (no trailing slash).
import { contact, social } from './site';

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://ciseducation.org').replace(/\/$/, '');
export const SITE_NAME = 'City International School';
const DEFAULT_IMAGE = '/images/slider/slider-01.jpg';

export const pages = {
  '/': {
    title: 'City International School Lucknow | CBSE School with ALfA Pedagogy',
    description:
      'City International School (CIS), Manas City, Lucknow – CBSE school known for ALfA “Accelerating Learning for All” pedagogy, top board results and holistic education. Admissions open 2026-27.',
    changefreq: 'weekly',
    priority: '1.0',
  },
  '/about': {
    title: 'About Us | City International School Lucknow',
    description:
      'Learn about City International School, founded by Dr. Sunita Gandhi: our mission, the Ipsative model, ALfA pedagogy, 4C skills and the leadership team.',
    priority: '0.8',
  },
  '/path': {
    title: 'PATH x ALfA Pedagogy | City International School',
    description:
      'PATH (Purposeful, Active, Transformative, Holistic) and ALfA (Accelerating Learning for All): paired, activity-based learning aligned with NEP 2020 and SDG 4.',
    priority: '0.8',
  },
  '/admission': {
    title: 'Admission 2026-27 | City International School Lucknow',
    description:
      'Admissions for 2026-27 are open at City International School, Lucknow. Apply online for Pre-Primary, Primary, Middle and Senior grades or call +91 91150 99992.',
    changefreq: 'weekly',
    priority: '0.9',
  },
  '/results': {
    title: 'CBSE Board Results & Toppers | City International School',
    description:
      'CBSE Class 10 and Class 12 toppers of City International School, Lucknow, including Yashita Srivastava (98.8%) and Anushtha Mishra (96.8%).',
    priority: '0.7',
  },
  '/careers': {
    title: 'Teaching Jobs & Careers | City International School Lucknow',
    description:
      'Join City International School, Lucknow. We hire passionate teachers and staff who believe in student-centred ALfA pedagogy. Send your resume to careers@ciseducation.org.',
    priority: '0.6',
  },
};

export const notFound = {
  title: 'Page not found | City International School',
  description: 'The page you are looking for does not exist.',
  noindex: true,
};

export function getSeo(path) {
  return pages[path] || notFound;
}

// schema.org data so Google can show the school's name, logo, address and phone in results.
export const schoolSchema = {
  '@context': 'https://schema.org',
  '@type': 'School',
  name: SITE_NAME,
  alternateName: 'CIS Lucknow',
  slogan: 'Excellence in all things',
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}${DEFAULT_IMAGE}`,
  telephone: contact.tel,
  email: contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Manas City, Indira Nagar',
    addressLocality: 'Lucknow',
    addressRegion: 'Uttar Pradesh',
    postalCode: '226016',
    addressCountry: 'IN',
  },
  founder: { '@type': 'Person', name: 'Dr. Sunita Gandhi' },
  sameAs: Object.values(social),
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// HTML <head> tags for a page; used when pre-rendering static HTML at build time.
export function headTags(path) {
  const seo = getSeo(path);
  const url = SITE_URL + (path === '/' ? '/' : path);
  const image = SITE_URL + (seo.image || DEFAULT_IMAGE);
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    seo.noindex ? '<meta name="robots" content="noindex, follow" />' : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ];
  if (path === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify(schoolSchema).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
}
