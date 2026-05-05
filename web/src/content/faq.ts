export interface FAQEntry {
  id: string;
}

/**
 * Stable IDs for FAQ entries.
 * Text content lives in i18n catalogs per research R7.
 */
export const faqEntries: FAQEntry[] = [
  { id: "how-verified" },
  { id: "data-privacy" },
  { id: "pricing" },
  { id: "regions" },
];
