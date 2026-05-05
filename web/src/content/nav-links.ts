export interface NavLink {
  id: string;
  href: string;
}

/**
 * Main navigation links pointing to section anchors.
 * Consistent with research R5.
 */
export const navLinks: NavLink[] = [
  { id: "features", href: "#features" },
  { id: "how-it-works", href: "#how-it-works" },
  { id: "for-clinics", href: "#for-clinics" },
  { id: "faq", href: "#faq" },
];
