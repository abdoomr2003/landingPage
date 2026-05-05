"use client";
import React from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";

interface FooterLink {
  id: string;
  href: string;
}

interface FooterColumn {
  id: string;
  links: FooterLink[];
}

const footerColumns: FooterColumn[] = [
  {
    id: "about",
    links: [
      { id: "our-story", href: "#" },
      { id: "careers", href: "#" },
      { id: "press", href: "#" },
    ],
  },
  {
    id: "product",
    links: [
      { id: "features", href: "#features" },
      { id: "doctors", href: "#doctors" },
      { id: "for-clinics", href: "#for-clinics" },
    ],
  },
  {
    id: "legal",
    links: [
      { id: "privacy", href: "#" },
      { id: "terms", href: "#" },
      { id: "cookies", href: "#" },
    ],
  },
  {
    id: "contact",
    links: [
      { id: "help", href: "#" },
      { id: "support", href: "#" },
      { id: "contact-us", href: "#" },
    ],
  },
];

export default function Footer() {
  const t = useTranslations("sections.footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-subtle border-t border-border pt-20 pb-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <Link href="/" className="font-display font-bold text-2xl tracking-tight">
              Tabibi
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {t("brand.description")}
            </p>
            <div className="flex items-center gap-4">
              <LocaleSwitcher />
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-4 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {footerColumns.map((column) => (
              <div key={column.id} className="flex flex-col gap-6">
                <h4 className="font-display font-bold text-sm uppercase tracking-wider text-foreground">
                  {t(`columns.${column.id}.title`)}
                </h4>
                <ul className="flex flex-col gap-4">
                  {column.links.map((link) => (
                    <li key={link.id}>
                      <Link
                        href={link.href}
                        className="text-muted-foreground hover:text-brand-primary transition-colors text-sm"
                      >
                        {t(`columns.${column.id}.links.${link.id}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-xs">
            {t("copyright", { year })}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-muted-foreground hover:text-brand-primary transition-colors text-xs" aria-label="Twitter">
              Twitter
            </a>
            <a href="#" className="text-muted-foreground hover:text-brand-primary transition-colors text-xs" aria-label="LinkedIn">
              LinkedIn
            </a>
            <a href="#" className="text-muted-foreground hover:text-brand-primary transition-colors text-xs" aria-label="Facebook">
              Facebook
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
