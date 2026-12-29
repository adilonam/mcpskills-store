import { notFound } from "next/navigation";

import { LocaleDocumentSync } from "@/components/i18n/locale-document-sync";
import { defaultLocale, isLocale } from "@/lib/i18n/config";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw) || raw === defaultLocale) {
    notFound();
  }

  return (
    <>
      <LocaleDocumentSync locale={raw} />
      {children}
    </>
  );
}
