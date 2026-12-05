import type { Metadata } from "next";
import { Comfortaa, Geologica, Golos_Text } from "next/font/google";
import "./globals.css";
import { ALT_LANG, SITE_LANG, SITE_URL, altUrl } from "./site";

/* Заголовки и крупные цифры — Geologica: геометрический гротеск с кириллицей,
   700 для заголовков, 300 для тонких цифр. Выбран предварительно из четырёх
   (Geologica, Wix Madefor Display, Sofia Sans, Commissioner) — меняется здесь
   и в --font-display. Текст — Golos Text, как на прежнем сайте. */
const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["cyrillic", "latin"],
  weight: ["300", "700"],
  display: "swap",
});

const golos = Golos_Text({
  variable: "--font-golos",
  subsets: ["cyrillic", "latin"],
  weight: ["400", "500"],
  display: "swap",
});

/* Comfortaa — только логотип, латиница. Бренд, не трогаем. */
const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

const SITE = SITE_URL;
/** Заголовок, описание и подпись ссылки пропуска — на языке версии: код
 *  один для русского и английского сайтов, язык задаёт `site.ts`. */
const META = {
  ru: {
    title: "Food2Mood — рекомендации, которые делают допродажи",
    description:
      "Несколько модулей на одном вкусовом профиле гостя: цифровое меню, помощник официанта, вкусовые аудитории для маркетинга. Для ресторанов, ритейла и доставки.",
    locale: "ru_RU",
    skip: "Перейти к содержимому",
  },
  en: {
    title: "Food2Mood — recommendations that drive upsells",
    description:
      "Modules on one guest taste profile: a digital menu, a waiter assistant, taste audiences for marketing. For restaurants, retail and delivery.",
    locale: "en_US",
    skip: "Skip to content",
  },
} as const;
const TITLE = META[SITE_LANG].title;
const DESCRIPTION = META[SITE_LANG].description;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s — Food2Mood" },
  description: DESCRIPTION,
  applicationName: "Food2Mood",
  openGraph: {
    type: "website",
    siteName: "Food2Mood",
    locale: META[SITE_LANG].locale,
    url: SITE,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: "/",
    languages: { [SITE_LANG]: `${SITE_URL}/`, [ALT_LANG]: altUrl("/") },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={SITE_LANG}
      className={`${geologica.variable} ${golos.variable} ${comfortaa.variable} antialiased`}
    >
      <body className="min-h-screen bg-paper font-sans text-ink">
        <a href="#content" className="skip-link">
          {META[SITE_LANG].skip}
        </a>
        {children}
      </body>
    </html>
  );
}
