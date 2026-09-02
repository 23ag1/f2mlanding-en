import type { Metadata } from "next";
import { Rubik, Comfortaa } from "next/font/google";
import "./globals.css";
import { ALT_LANG, SITE_LANG, SITE_URL, altUrl } from "./site";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const comfortaa = Comfortaa({
  variable: "--font-comfortaa",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SITE = SITE_URL;
const TITLE = "Food2Mood — AI food recommendations for restaurants and chains";
const DESCRIPTION =
  "We grow revenue with a set of AI tools built on guest data: a food recommendation engine that reads taste, mood and context.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s — Food2Mood" },
  description: DESCRIPTION,
  applicationName: "Food2Mood",
  // без этих полей ссылка в мессенджерах и соцсетях приходит без превью
  openGraph: {
    type: "website",
    siteName: "Food2Mood",
    locale: "en_US",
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
  // соседняя языковая версия живёт на своём домене — поисковику нужна связка
  alternates: {
    canonical: "/",
    languages: { [SITE_LANG]: `${SITE_URL}/`, [ALT_LANG]: altUrl("/") },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={SITE_LANG}
      className={`${rubik.variable} ${comfortaa.variable} antialiased`}
    >
      <body className="min-h-screen bg-white font-sans text-ink">
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
