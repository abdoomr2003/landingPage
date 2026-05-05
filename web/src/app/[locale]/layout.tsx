import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, localeMeta, type Locale } from "@/i18n/config";
import { manrope, inter } from "@/lib/fonts";
import "@/app/globals.css";

import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata();

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  const messages = await getMessages();

  const { dir } = localeMeta[locale as Locale];

  return (
    <html lang={locale} dir={dir} className={`${manrope.variable} ${inter.variable}`} suppressHydrationWarning>
      <body dir={dir} className="font-sans antialiased bg-surface-default text-neutral-900 flex flex-col min-h-screen" suppressHydrationWarning>
        <NextIntlClientProvider messages={messages}>
          <main className="flex-1">
            {children}
          </main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
