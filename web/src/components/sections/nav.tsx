"use client";

import React from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { navLinks } from "@/content/nav-links";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { LocaleSwitcher } from "@/components/layout/locale-switcher";

import { NavBlurOnScroll } from "@/components/animations/NavBlurOnScroll";

export default function Nav() {
  const t = useTranslations("sections.nav");

  return (
    <NavBlurOnScroll>
      {(isScrolled) => (
        <header
          className={cn(
            "fixed top-0 inset-x-0 z-50 transition-colors duration-300 h-16 flex items-center border-b",
            isScrolled
              ? "bg-surface-default/80 backdrop-blur-md border-border"
              : "bg-transparent border-transparent"
          )}
        >
          <nav className="container mx-auto px-4 flex items-center justify-between">
            {/* Brand */}
            <Link href="/" className="font-display font-bold text-xl tracking-tight">
              Tabibi
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <NavigationMenu>
                <NavigationMenuList>
                  {navLinks.map((link) => (
                    <NavigationMenuItem key={link.id}>
                      <Link href={link.href} className={cn(navigationMenuTriggerStyle(), "bg-transparent")}>
                        {t(`links.${link.id}`)}
                      </Link>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
              <LocaleSwitcher />
            </div>

            {/* Mobile Navigation */}
            <div className="flex md:hidden items-center gap-4">
              <LocaleSwitcher />
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label={t("menuLabel")}>
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                  <SheetHeader className="text-start mb-8">
                    <SheetTitle>Tabibi</SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.id}
                        href={link.href}
                        className="text-lg font-medium hover:text-brand-primary transition-colors"
                      >
                        {t(`links.${link.id}`)}
                      </Link>
                    ))}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </nav>
        </header>
      )}
    </NavBlurOnScroll>
  );
}
