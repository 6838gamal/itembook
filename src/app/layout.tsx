import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import { getDictionary } from "@/lib/dictionary";
import { i18n } from "@/lib/i18n-config";
import { LanguageSwitcher } from "@/components/language-switcher";

export const metadata: Metadata = {
  title: "ItemBook",
  description: "Your one-stop solution for local shopping and delivery.",
};

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: { lang: string };
}>) {
  const dictionary = await getDictionary(params.lang);
  const direction = params.lang === "ar" ? "rtl" : "ltr";

  return (
    <html lang={params.lang} dir={direction} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
         {params.lang === "ar" && (
            <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet" />
        )}
      </head>
      <body className={`font-body antialiased ${params.lang === 'ar' ? 'font-cairo' : 'font-sans'}`}>
        <div className="relative flex min-h-screen flex-col">
          <main className="flex-1">{children}</main>
          <footer className="bg-muted p-6 md:py-8 w-full">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-muted-foreground text-center sm:text-left">
                &copy; {new Date().getFullYear()} ItemBook. {dictionary.footer.rights}
              </p>
              <LanguageSwitcher />
            </div>
          </footer>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
