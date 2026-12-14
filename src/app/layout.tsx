import type { Metadata } from "next";
import { Hind_Siliguri, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";
import "./homepage.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LocaleProvider } from "@/components/LocaleProvider";
import { getLocale } from "@/lib/locale";
import { getHomepageData } from "@/lib/site-data";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-hind-siliguri",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-noto-serif-bengali",
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const site = getHomepageData(locale).site;
  return {
    title: site.name,
    description: site.topMessage,
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const locale = await getLocale();

  return (
    <html lang={locale} dir="ltr">
      <body className={`${hindSiliguri.variable} ${notoSerifBengali.variable}`}>
        <LocaleProvider initialLocale={locale}>
          <Header />
          {children}
          <Footer locale={locale} />
        </LocaleProvider>
      </body>
    </html>
  );
}
