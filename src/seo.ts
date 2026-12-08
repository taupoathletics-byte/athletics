/**
 * Search engine settings: the club's one official address, each page's title
 * and description, and the structured data (schema.org JSON-LD) that tells
 * Google this site IS Taupō Athletics Club — so a search for "Taupo
 * Athletics" or "Taupo Athletics Club" finds taupoathletics.org.nz rather
 * than the old Sporty page.
 *
 * Used twice: by <Seo> in the browser (page changes) and by
 * scripts/prerender.mjs at build time, which writes every page as real HTML
 * with these tags already in it, plus sitemap.xml and robots.txt.
 */
import { contactEmail, legal, links, venue } from '@/data/about'
import { policies } from '@/data/policies'

/** The club's own domain — every canonical link, sitemap entry and schema id uses it. */
export const SITE_URL = 'https://taupoathletics.org.nz'
/** The old club website (Sporty). Listed in `sameAs` so search engines know it's the same club. */
export const OLD_SITE = 'https://www.sporty.co.nz/taupoathletics'

/** Every way people write the club's name, macron or not. */
export const NAME_VARIANTS = [
  'Taupō Athletics Club',
  'Taupo Athletics Club',
  'Taupō Athletics',
  'Taupo Athletics',
  'Athletics Taupō',
  'Athletics Taupo',
]

export interface PageSeo {
  path: string
  title: string
  description: string
  /** Keep out of search results (private or utility pages). */
  noindex?: boolean
  /** Sitemap priority, 0–1. */
  priority?: number
}

const brand = 'Taupō Athletics Club'

const policyPages: PageSeo[] = policies.map((policy) => ({
  path: `/policies/${policy.slug}`,
  title: `${policy.title} | ${brand}`,
  description: policy.summary,
  priority: 0.4,
}))

export const pages: PageSeo[] = [
  {
    path: '/',
    title: 'Taupō Athletics Club | Kids’ athletics in Taupo — ASB Get Set Go & Run Jump Throw',
    description:
      'Taupō Athletics Club (Taupo Athletics) — club nights every Thursday at Owen Delany Park, Taupō, for ages 3–14: ASB Get Set Go, ASB Run Jump Throw, Ribbon Days and a Development Squad. Register for 2026/27.',
    priority: 1,
  },
  {
    path: '/club-nights',
    title: `Club Nights | ${brand}`,
    description:
      'Thursday club nights at Owen Delany Park, Taupō: ASB Get Set Go for Grades 3–6 (5:30–6:30pm) and ASB Run Jump Throw for Grades 7–14 (5:30–7pm). Where to park, check-in and the Development Squad.',
    priority: 0.9,
  },
  {
    path: '/registration',
    title: `Registration 2026/27 | ${brand}`,
    description:
      'Register with Taupō Athletics Club for the 2026/27 season through GameDay. Fees, grades, what each grade does and how to find your child’s grade.',
    priority: 0.9,
  },
  {
    path: '/devsquad',
    title: `Development Squad | ${brand}`,
    description:
      'The Taupō Athletics Development Squad: extra Monday-night coaching for Grades 10+ in event technique, strength, agility and power.',
    priority: 0.7,
  },
  {
    path: '/events',
    title: `Ribbon Days & Events | ${brand}`,
    description:
      'Upcoming Ribbon Days, Colgate Games, the Pentathlon and Children’s Champs across Waikato Bay of Plenty, the events for each grade, and what to bring.',
    priority: 0.8,
  },
  {
    path: '/club-records',
    title: `Club Records | ${brand}`,
    description: 'Taupō Athletics Club records: the best marks ever set at club nights, by event, grade and gender.',
    priority: 0.7,
  },
  {
    path: '/team',
    title: `Committee & Coaches | ${brand}`,
    description: 'Meet the Taupō Athletics Club committee, coaches and volunteers.',
    priority: 0.6,
  },
  {
    path: '/volunteer',
    title: `Volunteer | ${brand}`,
    description:
      'Help at Taupō Athletics club nights — timing, measuring, ASB Get Set Go helpers and committee roles. No athletics experience needed.',
    priority: 0.6,
  },
  {
    path: '/faqs',
    title: `FAQs | ${brand}`,
    description:
      'Answers to common questions about Taupō Athletics Club: registration, refunds, age groups, club nights, Ribbon Days and singlets.',
    priority: 0.6,
  },
  {
    path: '/calendar',
    title: `AWBoP Calendar | ${brand}`,
    description: 'The Athletics Waikato Bay of Plenty competition calendar, for Taupō Athletics families.',
    priority: 0.4,
  },
  {
    path: '/policies',
    title: `Club Policies | ${brand}`,
    description:
      'Taupō Athletics Club policies: safeguarding, complaints, refunds and health & safety.',
    priority: 0.5,
  },
  ...policyPages,
  { path: '/my-results', title: `My Results | ${brand}`, description: 'Families: view your children’s club night results with your access code.', noindex: true },
  { path: '/check-in', title: `Check in | ${brand}`, description: 'Check in to tonight’s club night.', noindex: true },
  { path: '/unsubscribe', title: `Unsubscribe | ${brand}`, description: 'Unsubscribe from club newsletters.', noindex: true },
  { path: '/admin/incidents', title: `Safety registers | ${brand}`, description: 'Committee safety registers.', noindex: true },
  { path: '/brand', title: `Brand | ${brand}`, description: 'Style guide.', noindex: true },
]

export const notFoundSeo: PageSeo = { path: '', title: `Page not found | ${brand}`, description: 'That page could not be found.', noindex: true }

export function seoFor(pathname: string): PageSeo {
  const p = pathname.replace(/\/+$/, '') || '/'
  return pages.find((x) => x.path === p) ?? notFoundSeo
}

export const canonical = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`

/** The club as structured data, on every page. */
export function organisationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['SportsClub', 'SportsOrganization'],
        '@id': `${SITE_URL}/#club`,
        name: brand,
        legalName: legal.name,
        alternateName: NAME_VARIANTS.filter((n) => n !== brand),
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.jpg`,
        image: `${SITE_URL}/logo.jpg`,
        email: contactEmail,
        sport: 'Athletics',
        description:
          'Taupō Athletics Club runs athletics club nights for children aged 3–14 in Taupō, New Zealand: ASB Get Set Go (Grades 3–6), ASB Run Jump Throw (Grades 7–14), a Development Squad, and teams for Ribbon Days and regional competitions.',
        foundingLocation: 'Taupō, New Zealand',
        areaServed: { '@type': 'City', name: 'Taupō' },
        address: {
          '@type': 'PostalAddress',
          streetAddress: venue.address.split(',')[0],
          addressLocality: 'Taupō',
          addressRegion: 'Waikato',
          addressCountry: 'NZ',
        },
        location: {
          '@type': 'SportsActivityLocation',
          name: venue.name,
          address: {
            '@type': 'PostalAddress',
            streetAddress: venue.address.split(',')[0],
            addressLocality: 'Taupō',
            addressRegion: 'Waikato',
            addressCountry: 'NZ',
          },
        },
        sameAs: [links.facebook, OLD_SITE],
        memberOf: { '@type': 'SportsOrganization', name: 'Athletics Waikato Bay of Plenty', url: 'https://athleticswaikatobayofplenty.org.nz/' },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: brand,
        alternateName: NAME_VARIANTS.filter((n) => n !== brand),
        inLanguage: 'en-NZ',
        publisher: { '@id': `${SITE_URL}/#club` },
      },
    ],
  }
}

/** The head tags for one page, as an HTML string (used by the build-time prerender). */
export function headTags(page: PageSeo): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
  const url = page.path ? canonical(page.path) : ''
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    page.noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    url && `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Taupō Athletics Club" />',
    '<meta property="og:locale" content="en_NZ" />',
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    url && `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}/og-image.jpg" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}/og-image.jpg" />`,
    `<script type="application/ld+json">${JSON.stringify(organisationSchema()).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ')
}
