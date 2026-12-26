/**
 * Business details shown in the contact section and the legal pages. A null value shows as a yellow "To confirm"
 * marker on the site, so fill these in rather than editing the pages.
 */
export const siteDetails: {
  /** The registered business or person members have an agreement with. */
  legalName: string | null;
  email: string | null;
  /** With country code, e.g. "+264 ..." */
  whatsapp: string | null;
  location: string;
} = {
  legalName: null,
  email: null,
  whatsapp: null,
  location: "Windhoek, Namibia",
};

/** While true, the legal pages show a draft notice and search engines are told not to index them. */
export const LEGAL_PAGES_ARE_DRAFT = true;
