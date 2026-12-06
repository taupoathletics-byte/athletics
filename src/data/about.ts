/**
 * Club identity, venue, contact details, legal registration and external links.
 * Single source of truth for the "about the club" facts used across the site.
 */

export const clubName = 'Taupō Athletics Club'
export const tagline = 'Fun, whānau-friendly athletics at Owen Delany Park'
export const mission =
  'To promote, develop, foster and administer the sport of athletics in all its various disciplines for the benefit of our members.'

/**
 * The club has confirmed the park is spelled "Delany" (one 'e') — not the
 * "Delaney" used on the old Sporty site. The street is still to be confirmed:
 * `address` is the only line that needs changing.
 */
export const venue = {
  name: 'Owen Delany Park',
  address: 'Centennial Drive, Taupō',
  mapsQuery: 'Owen Delany Park, Taupō',
  /** Where families should park for club nights (from the club, Nov 2026). */
  parking:
    'Park opposite the netball courts and walk straight down onto the athletics field — it’s quicker than walking around from the main Owen Delany carpark.',
}

export const contactEmail = 'secretary@taupoathletics.org.nz'
export const secretaryEmail = 'secretary@taupoathletics.org.nz'

export const legal = {
  name: 'Taupō Athletics Club Inc.',
  societyNumber: 'Incorporated Society No. 50018420',
  taxExempt: 'Tax Exempt Organisation (Amateur Games) 147-001-657',
}

export const links = {
  /** Direct GameDay registration form. Also in `registration.url` (fees.ts). */
  register: 'https://regoform.mygameday.app/#/AIYMtqSliPYrpZAIT5/Ah1tUjkzXge5s7Htn7',
  facebook: 'https://www.facebook.com/taupoathletics',
  awbop: 'https://athleticswaikatobayofplenty.org.nz/competition/events/',
  /** Club singlets are ordered direct from Code Sport. */
  codesport: 'https://codesport.co.nz/catalog/taupo-athletics-club-1107583.htmx',
  grassroots: 'https://www.grassrootstrust.co.nz/trust/',
  cheal: 'https://www.cheal.co.nz/',
  /** Get Set Go run sheets — the coach and helper lesson plans. */
  getSetGoPortal: '/getsetgo/',
  /**
   * The gated admin area of the same portal (results entry, attendance).
   * ?view=admin opens the passcode screen directly — without it the portal
   * always opened on the run sheets, so "Admin Portal" dropped people on the
   * lesson plans and left them to find the admin tab themselves.
   */
  adminPortal: '/getsetgo/?view=admin',
}
