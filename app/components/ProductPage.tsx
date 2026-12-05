import { ProductNav } from "./ProductNav";
import { StepsPlate } from "./Pill";
import { LeadForm } from "./sections/LeadForm";
import { Footer } from "./sections/Footer";
import {
  MODULE_WORDS,
  ModuleFeatures,
  ModuleGains,
  ModuleHero,
  ModuleOthers,
  ModuleResult,
} from "./sections/product/ModuleSections";
import { productBySlug } from "../products";
import { storyFor } from "../product-content";
import { type Lang } from "../i18n";

/** Каркас страницы модуля — один на все четыре; страницы отличаются только
 *  текстом из `product-content.ts` и цифрой из `products.ts`.
 *
 *  Первый экран с живым демо → переключатель модулей → как это работает
 *  (тёмная плита) → что получает заведение (с кадром в обстановке) →
 *  возможности → результат, если он измерен (лаймовая плита) → соседние
 *  модули → заявка → подвал. Отступ снизу на телефоне — под пилюлю
 *  переключателя, иначе она перекрывает конец страницы. */
export function ProductPage({ slug, lang = "ru" }: { slug: string; lang?: Lang }) {
  const product = productBySlug(lang, slug);
  const story = storyFor(lang, slug);
  return (
    <main id="content" className="w-full [overflow-x:clip] pb-24 lg:pb-0">
      <ModuleHero product={product} story={story} lang={lang} />
      <ProductNav slug={slug} lang={lang} />
      <StepsPlate label={product.short} title={MODULE_WORDS[lang].how} steps={story.steps} />
      <ModuleGains slug={slug} story={story} lang={lang} />
      <ModuleFeatures story={story} lang={lang} />
      <ModuleResult product={product} story={story} lang={lang} />
      <ModuleOthers slug={slug} lang={lang} />
      <LeadForm lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}
