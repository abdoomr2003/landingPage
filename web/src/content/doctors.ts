/**
 * Pure helper to derive monograms from localized names.
 * Used for doctor avatars where an image is not available.
 * Consistent with research.md R3.
 */
export function getInitials(name: string): string {
  if (!name) return "";
  
  // Split by whitespace and filter out honorary titles if needed,
  // but research says keep it simple: take first character of first and last words.
  const titles = ["dr.", "dr", "d.", "د.", "د"];
  const parts = name.trim().split(/\s+/).filter(p => !titles.includes(p.toLowerCase()));
  
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0]?.charAt(0).toUpperCase() ?? "";
  
  const first = parts[0]?.charAt(0).toUpperCase() ?? "";
  const last = parts[parts.length - 1]?.charAt(0).toUpperCase() ?? "";
  
  return `${first}${last}`;
}

export interface DoctorCardSample {
  id: string;
  nameKey: string;
  specialtyKey: string;
  rating: number;
  isVerified: boolean;
}

/**
 * Sample doctor data keys.
 * Actual strings live in i18n/messages/*.json per R4 and FR-005.
 */
export const doctors: DoctorCardSample[] = [
  { id: "sara-khan", nameKey: "saraKhan", specialtyKey: "cardiology", rating: 4.9, isVerified: true },
  { id: "omar-haddad", nameKey: "omarHaddad", specialtyKey: "pediatrics", rating: 4.8, isVerified: true },
  { id: "layla-mansour", nameKey: "laylaMansour", specialtyKey: "dermatology", rating: 4.9, isVerified: true },
  { id: "khaled-younis", nameKey: "khaledYounis", specialtyKey: "gp", rating: 4.7, isVerified: false },
  { id: "mariam-saleh", nameKey: "mariamSaleh", specialtyKey: "dentistry", rating: 4.6, isVerified: true },
  { id: "adam-ng", nameKey: "adamNg", specialtyKey: "orthopedics", rating: 4.9, isVerified: true },
];
