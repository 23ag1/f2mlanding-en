import { languagesFor } from "./site";
import { Hero } from "./components/sections/Hero";
import { ThreeSolutions } from "./components/sections/deck/ThreeSolutions";
import { ProfileHub } from "./components/sections/deck/ProfileHub";
import { RevenueImpact } from "./components/sections/deck/RevenueImpact";
import { Channels } from "./components/sections/Channels";
import { Faq } from "./components/sections/Faq";
import { Footer } from "./components/sections/Footer";
import { DICT } from "./i18n";

export const metadata = {
  title: "Food2Mood — AI food recommendations for restaurants",
  description:
    "Recommendation engine, waiter assistant and taste audiences built on one digital taste profile of the guest.",
  alternates: { canonical: "/", languages: languagesFor("/") },
};

/** Главная английской версии. Она занимает корень своего домена: русская
 *  версия — отдельный сайт с отдельным репозиторием. */
export default function Home() {
  return (
    <main id="content" lang="en" className="w-full [overflow-x:clip]">
      <Hero lang="en" current="/" title={[...DICT.en.hero.title]} />
      <ThreeSolutions lang="en" leadHref="/for-business/" />
      <ProfileHub lang="en" />
      <RevenueImpact lang="en" />
      <Channels lang="en" />
      <Faq lang="en" leadHref="/for-business/#lead" />
      <Footer lang="en" />
    </main>
  );
}
