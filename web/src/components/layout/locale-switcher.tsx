"use client";

import * as React from "react";
import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { locales, localeMeta, type Locale } from "@/i18n/config";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export function LocaleSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  return (
    <div className="flex items-center">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger className="h-8 px-2 text-xs">
              {localeMeta[locale].displayName}
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[120px] gap-1 p-2">
                {locales.map((l) => (
                  <li key={l}>
                    <Link
                      href={pathname}
                      locale={l}
                      className="block w-full rounded-md p-2 text-start text-xs hover:bg-muted"
                    >
                      {localeMeta[l].displayName}
                    </Link>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
