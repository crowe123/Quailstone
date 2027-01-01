/**
 * Single renter-handoff file. Every piece of business identity on the site
 * reads from here. To swap in a tenant's details: edit, rebuild, redeploy.
 *
 * Phone, address and opening hours are the owner's supplied or confirmed values.
 * Email is optional: leave it empty and nothing renders.
 */
export const site = {
  brand: 'Quailstone Landscaping',
  shortBrand: 'Quailstone',
  domain: 'quailstonelandscaping.com',
  url: 'https://quailstonelandscaping.com',

  // Supplied by the owner (display + E.164).
  phone: { display: '(619) 539-1658', e164: '+16195391658' },

  // Supplied by the owner, used exactly as given.
  address: {
    street: 'Industrious, Downtown, 401 West A Street, Suite 200',
    city: 'San Diego',
    region: 'CA',
    postalCode: '92101',
    country: 'US',
  },

  // Optional contact email (none supplied). Empty renders nothing.
  email: '',

  // Confirmed by the owner.
  hours: { display: 'Monday to Saturday, 7 a.m. to 6 p.m.', schema: 'Mo-Sa 07:00-18:00' },

  // Who does the work. This is a lead-generation site: the brand arranges the work and an
  // independent local contractor carries it out. Shown in the footer and on the About page.
  disclosure: 'Quailstone Landscaping arranges landscaping work in San Diego County. The work itself is carried out by an independent local landscape contractor.',

  city: 'San Diego',
  county: 'San Diego County',
  state: 'California',
  stateAbbr: 'CA',
  serviceArea: 'San Diego and San Diego County',
  geo: { lat: 32.7190, lng: -117.1669 },

  // Launch gate. Each entry is an input that was not supplied at build time and is still a
  // placeholder. `npm run check -- --launch` fails while this list is not empty. Remove an
  // entry only when the real value has been entered above.
  pending: [],

  // Formspree form URL (supplied). Forms render only when set.
  formEndpoint: 'https://formspree.io/f/xvkrddkq',

  // Google Analytics 4 measurement ID (G-...). Empty loads nothing and hides its privacy section, so the
  // privacy page always matches what the site does.
  ga4Id: 'G-4BL4NM2Y9W',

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
