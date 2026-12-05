import { ProductPage } from "../../components/ProductPage";
import { SITE_LANG, languagesFor } from "../../site";
import { productBySlug } from "../../products";

const PRODUCT = productBySlug(SITE_LANG, "engine");

export const metadata = {
  title: PRODUCT.title,
  description: PRODUCT.line,
  alternates: { canonical: "/products/engine/", languages: languagesFor("/products/engine/") },
};

/** Страница продукта. Каркас, содержание и порядок экранов — в
 *  `components/ProductPage.tsx` и `product-content.ts`: четыре страницы
 *  отличаются только текстом, и жить он должен в одном месте. */
export default function Page() {
  return <ProductPage slug="engine" lang={SITE_LANG} />;
}
