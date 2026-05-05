export type Portal = "patient" | "admin";

export interface Segment {
  id: string;
  order: number;
  portal: Portal;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  i18nKey: string;
}

export const segments: Segment[] = [
  {
    id: "search",
    order: 0,
    portal: "patient",
    imageSrc: "/images/Screenshot 2026-05-04 010917.png",
    imageWidth: 390,
    imageHeight: 844,
    i18nKey: "sections.features.items.0",
  },
  {
    id: "verified",
    order: 1,
    portal: "patient",
    imageSrc: "/images/Screenshot 2026-05-04 011232.png",
    imageWidth: 390,
    imageHeight: 844,
    i18nKey: "sections.features.items.1",
  },
  {
    id: "instant",
    order: 2,
    portal: "patient",
    imageSrc: "/images/Screenshot 2026-05-04 011239.png",
    imageWidth: 390,
    imageHeight: 844,
    i18nKey: "sections.features.items.2",
  },
  {
    id: "history",
    order: 3,
    portal: "patient",
    imageSrc: "/images/Screenshot 2026-05-04 011245.png",
    imageWidth: 390,
    imageHeight: 844,
    i18nKey: "sections.features.items.3",
  },
  {
    id: "reminders",
    order: 4,
    portal: "patient",
    imageSrc: "/images/Screenshot 2026-05-04 011311.png",
    imageWidth: 390,
    imageHeight: 844,
    i18nKey: "sections.features.items.4",
  },
  {
    id: "support",
    order: 5,
    portal: "patient",
    imageSrc: "/images/Screenshot 2026-05-04 011316.png",
    imageWidth: 390,
    imageHeight: 844,
    i18nKey: "sections.features.items.5",
  },
  {
    id: "admin-dashboard",
    order: 6,
    portal: "admin",
    imageSrc: "/images/image_2026-05-04_00-48-13.png",
    imageWidth: 1280,
    imageHeight: 832,
    i18nKey: "sections.adminPortal",
  },
  {
    id: "admin-management",
    order: 7,
    portal: "admin",
    imageSrc: "/images/Screenshot 2026-05-04 010857.png",
    imageWidth: 1280,
    imageHeight: 832,
    i18nKey: "sections.adminPortal.management",
  },
];
