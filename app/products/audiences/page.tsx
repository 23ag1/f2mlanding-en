import { ProductPage } from "../../components/ProductPage";
import { SITE_LANG, languagesFor } from "../../site";
import { productBySlug } from "../../products";

const PRODUCT = productBySlug(SITE_LANG, "audiences");

export const metadata = {
  title: PRODUCT.title,
  description: PRODUCT.line,
  alternates: { canonical: "/products/audiences/", languages: languagesFor("/products/audiences/") },
};

/** Страница продукта. Каркас, содержание и порядок экранов — в
 *  `components/ProductPage.tsx` и `product-content.ts`: четыре страницы
 *  отличаются только текстом, и жить он должен в одном месте. */
export default function Page() {
  return <ProductPage slug="audiences" lang={SITE_LANG} />;
}
