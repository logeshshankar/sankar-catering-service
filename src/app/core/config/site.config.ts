/**
 * Edit this file to change contact details across the whole site.
 * whatsappNumber: country code + number, digits only (no +, spaces or dashes).
 */
export const SITE = {
  name: 'Sankar Catering',
  phoneDisplay: '+91 6379979507',
  phoneHref: 'tel:+916379979507',
  whatsappNumber: '916379979507',
  email: 'hello@sankarcatering.com',
  addressLines: ['401/2 2nd Street, Agan Nagar', 'Arakkonam 631002', 'Tamil Nadu, India'],
  hours: 'Monday to Saturday, 9:00 am to 8:00 pm',
  serviceArea: 'Arakkonam and surrounding districts',
  /** POST endpoint for the enquiry form. Empty string disables direct sending and falls back to WhatsApp/email. */
  enquiryEndpoint: '/api/enquiry',
} as const;
