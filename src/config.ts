/**
 * Single renter-handoff file. Every piece of business identity on the site
 * reads from here. To swap in a tenant's details: edit, rebuild, redeploy.
 *
 * PENDING INPUTS: phone, address, email, hours and analytics ID were
 * not supplied at build time. The values marked PLACEHOLDER below must be
 * replaced before the site is pointed at the live domain.
 */
export const site = {
  brand: 'Quailstone Landscaping',
  shortBrand: 'Quailstone',
  domain: 'quailstonelandscaping.com',
  url: 'https://quailstonelandscaping.com',

  // PLACEHOLDER — replace with the supplied number (display + E.164).
  phone: { display: '(619) 555-0142', e164: '+16195550142' },

  // PLACEHOLDER — replace with the supplied street address, used exactly as given.
  address: {
    street: '',
    city: 'San Diego',
    region: 'CA',
    postalCode: '',
    country: 'US',
  },

  // PLACEHOLDER — contact email.
  email: '',

  // PLACEHOLDER — confirm with the tenant.
  hours: { display: 'Monday to Saturday, 7 a.m. to 6 p.m.', schema: 'Mo-Sa 07:00-18:00' },

  // Who does the work. This is a lead-generation site: the brand arranges the work and an
  // independent local contractor carries it out. Shown in the footer and on the About page.
  disclosure: 'Quailstone Landscaping arranges landscaping work in San Diego County. The work itself is carried out by an independent local landscape contractor.',

  city: 'San Diego',
  county: 'San Diego County',
  state: 'California',
  stateAbbr: 'CA',
  serviceArea: 'San Diego and San Diego County',
  geo: { lat: 32.7157, lng: -117.1611 },

  // Contractor licence number. Empty renders nothing; never invent one.
  license: '',

  // Launch gate. Each entry is an input that was not supplied at build time and is still a
  // placeholder. `npm run check -- --launch` fails while this list is not empty. Remove an
  // entry only when the real value has been entered above.
  pending: ['phone', 'address', 'email', 'hours', 'analytics', 'license'],

  // Formspree form URL (supplied). Forms render only when set.
  formEndpoint: 'https://formspree.io/f/xvkrddkq',

  // PLACEHOLDER — 'ga4' | 'plausible' and the measurement ID / domain. Tag renders only when set.
  analytics: { provider: '' as '' | 'ga4' | 'plausible', id: '' },

  // Review destination for /leave-a-review/ (Google, Facebook or Trustpilot URL).
  reviewUrl: '',

  theme: { primary: '#22302a', accent: '#b0461f', sand: '#f5f1e8' },
  // schema.org type for the LocalBusiness block (home and contact only).
  schemaType: 'HomeAndConstructionBusiness',
};

export const telHref = `tel:${site.phone.e164}`;
export const fullAddress = [site.address.street, `${site.address.city}, ${site.address.region} ${site.address.postalCode}`.trim()]
  .filter(Boolean)
  .join(', ');
export const abs = (path: string) => new URL(path, site.url).href;
