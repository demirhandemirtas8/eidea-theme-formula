/**
 * Formula teması: klinik/minimal cilt bakımı estetiğinden ilham alan e-ticaret teması.
 *
 * Section şablonları, snippet'ler ve CSS bu dosyada değil, paket kökündeki `sections/`,
 * `snippets/`, `designs/` ve `assets/` dosyalarında yaşar. Bu modül o dosyaları (üretilmiş
 * `generated/files.ts` üzerinden) okuyup `@{...}` parçalarını çözer ve platformun kullandığı
 * sabitleri dışa açar.
 *
 * Section tipi dosya adından gelir (`sections/hero.ei` → `hero`), `{% schema %}` içindeki
 * `name`'den değil. `nav-header`/`footer-menu` tipleri platformdaki header/footer rolleriyle
 * eşleşir; içerik Formula'ya özgüdür.
 */
import { resolveFragments } from "./fragments.js";
import { THEME_SOURCE_FILES } from "./generated/files.js";

function themeFile(path: string): string {
  const source = THEME_SOURCE_FILES[path];
  if (source === undefined) throw new Error(`Formula: tema dosyası bulunamadı: ${path}`);
  return resolveFragments(source, path);
}

/**
 * Ürün kartı snippet'i (`snippets/product-card.ei`). Section'lar bunu
 * `{% render 'product-card', name: ..., url: ..., price_formatted: ... %}` ile çağırır.
 * `render` argümanları filtre zinciri kabul etmediği için `price_formatted` çağıran tarafta
 * `{% assign %}` ile önceden hesaplanır.
 */
export const FORMULA_PRODUCT_CARD_SNIPPET = themeFile("snippets/product-card.ei");

export const FORMULA_NAV_HEADER = themeFile("sections/nav-header.ei");
/** "Ortalı Logo" tasarım varyantı; `FORMULA_SECTION_DESIGNS["nav-header"]` içinde sunulur. */
export const FORMULA_NAV_HEADER_CENTERED = themeFile("designs/nav-header-centered.ei");
export const FORMULA_HERO = themeFile("sections/hero.ei");
export const FORMULA_QUIZ_BANNER = themeFile("sections/quiz-banner.ei");
export const FORMULA_BESTSELLERS = themeFile("sections/bestsellers-grid.ei");
export const FORMULA_CONCERNS = themeFile("sections/shop-by-concern.ei");
export const FORMULA_PHILOSOPHY = themeFile("sections/philosophy-band.ei");
export const FORMULA_FOOTER_MENU = themeFile("sections/footer-menu.ei");
export const FORMULA_ANNOUNCEMENT_BAR = themeFile("sections/announcement-bar.ei");
export const FORMULA_MARQUEE = themeFile("sections/brand-marquee.ei");
export const FORMULA_COLLECTION_LIST = themeFile("sections/collection-list.ei");
export const FORMULA_COLLECTION_SHOWCASE = themeFile("sections/collection-showcase.ei");
export const FORMULA_GENERAL_SHOWCASE = themeFile("sections/general-showcase.ei");
export const FORMULA_FAQ = themeFile("sections/faq.ei");
export const FORMULA_STORY_ROW = themeFile("sections/story-row.ei");
export const FORMULA_SLIDER = themeFile("sections/slider.ei");
export const FORMULA_STATS = themeFile("sections/stats.ei");
export const FORMULA_TEXT_BLOCK = themeFile("sections/text-block.ei");
export const FORMULA_TEXT_COLUMNS = themeFile("sections/text-columns.ei");
export const FORMULA_TESTIMONIAL = themeFile("sections/testimonial.ei");
export const FORMULA_NUMBERED_LIST = themeFile("sections/numbered-list.ei");
export const FORMULA_404 = themeFile("sections/main-404.ei");
export const FORMULA_CHECKOUT_SUCCESS = themeFile("sections/main-checkout-success.ei");
export const FORMULA_INGREDIENT_SPOTLIGHT = themeFile("sections/ingredient-spotlight.ei");
export const FORMULA_ROUTINE_STEPS = themeFile("sections/routine-steps.ei");
export const FORMULA_TRUST_BAR = themeFile("sections/trust-bar.ei");
export const FORMULA_PRESS_MENTIONS = themeFile("sections/press-mentions.ei");
export const FORMULA_VIDEO_BANNER = themeFile("sections/video-banner.ei");
export const FORMULA_JOURNAL_TEASER = themeFile("sections/journal-teaser.ei");
export const FORMULA_COMPARISON_TABLE = themeFile("sections/comparison-table.ei");
export const FORMULA_NEWSLETTER = themeFile("sections/newsletter-signup.ei");
export const FORMULA_COLLAGE = themeFile("sections/collage.ei");
export const FORMULA_MULTIROW = themeFile("sections/multirow.ei");
export const FORMULA_BEFORE_AFTER = themeFile("sections/before-after.ei");
export const FORMULA_RECENTLY_VIEWED = themeFile("sections/recently-viewed.ei");
export const FORMULA_RELATED_PRODUCTS = themeFile("sections/related-products.ei");
export const FORMULA_CONTACT_FORM = themeFile("sections/contact-form.ei");
export const FORMULA_BRANDS_SLIDER = themeFile("sections/brands-slider.ei");
export const FORMULA_COUNTDOWN_PROMOTION = themeFile("sections/countdown-promotion.ei");
export const FORMULA_SHOPPABLE_IMAGE = themeFile("sections/shoppable-image.ei");
export const FORMULA_BUNDLE_BUILDER = themeFile("sections/bundle-builder.ei");
export const FORMULA_SHOPPABLE_VIDEO = themeFile("sections/shoppable-video.ei");
export const FORMULA_DELIVERY_AVAILABILITY = themeFile("sections/delivery-availability.ei");
export const FORMULA_UGC_GALLERY = themeFile("sections/ugc-gallery.ei");

/**
 * Studio'nun "Section Ekle" kütüphanesinde, sayfada henüz kullanılmasalar da her zaman
 * sunulan section'lar. Sıra, kütüphanedeki gösterim sırasıdır.
 */
export const FORMULA_LIBRARY_SECTIONS: { type: string; content: string }[] = [
  { type: "announcement-bar", content: FORMULA_ANNOUNCEMENT_BAR },
  { type: "countdown-promotion", content: FORMULA_COUNTDOWN_PROMOTION },
  { type: "shoppable-image", content: FORMULA_SHOPPABLE_IMAGE },
  { type: "bundle-builder", content: FORMULA_BUNDLE_BUILDER },
  { type: "shoppable-video", content: FORMULA_SHOPPABLE_VIDEO },
  { type: "delivery-availability", content: FORMULA_DELIVERY_AVAILABILITY },
  { type: "ugc-gallery", content: FORMULA_UGC_GALLERY },
  { type: "brand-marquee", content: FORMULA_MARQUEE },
  { type: "brands-slider", content: FORMULA_BRANDS_SLIDER },
  { type: "collection-list", content: FORMULA_COLLECTION_LIST },
  { type: "collection-showcase", content: FORMULA_COLLECTION_SHOWCASE },
  { type: "general-showcase", content: FORMULA_GENERAL_SHOWCASE },
  { type: "stats", content: FORMULA_STATS },
  { type: "faq", content: FORMULA_FAQ },
  { type: "story-row", content: FORMULA_STORY_ROW },
  { type: "slider", content: FORMULA_SLIDER },
  { type: "text-block", content: FORMULA_TEXT_BLOCK },
  { type: "text-columns", content: FORMULA_TEXT_COLUMNS },
  { type: "testimonial", content: FORMULA_TESTIMONIAL },
  { type: "numbered-list", content: FORMULA_NUMBERED_LIST },
  { type: "ingredient-spotlight", content: FORMULA_INGREDIENT_SPOTLIGHT },
  { type: "routine-steps", content: FORMULA_ROUTINE_STEPS },
  { type: "trust-bar", content: FORMULA_TRUST_BAR },
  { type: "press-mentions", content: FORMULA_PRESS_MENTIONS },
  { type: "video-banner", content: FORMULA_VIDEO_BANNER },
  { type: "journal-teaser", content: FORMULA_JOURNAL_TEASER },
  { type: "comparison-table", content: FORMULA_COMPARISON_TABLE },
  { type: "newsletter-signup", content: FORMULA_NEWSLETTER },
  { type: "collage", content: FORMULA_COLLAGE },
  { type: "multirow", content: FORMULA_MULTIROW },
  { type: "before-after", content: FORMULA_BEFORE_AFTER },
  { type: "recently-viewed", content: FORMULA_RECENTLY_VIEWED },
  { type: "related-products", content: FORMULA_RELATED_PRODUCTS },
  { type: "contact-form", content: FORMULA_CONTACT_FORM },
];

/** Kütüphane section'larının, görsel efektlerinin ve reveal animasyonunun CSS'i (`assets/sections.css`). */
export const FORMULA_LIBRARY_SECTIONS_CSS = themeFile("assets/sections.css");

/**
 * Projenin `assets/theme.css` dosyası: tema temeli (`assets/theme.css`, renk/yazı tipi
 * değişkenleri ve çekirdek section'lar) + kütüphane section'larının CSS'i. `--color-*` ve
 * `--font-*` değişkenleri Tema Ayarları panelindeki adlarla eşleşir; mağazanın seçtiği
 * değerler render sırasında `:root` üzerine yazılır.
 */
export const FORMULA_THEME_CSS = themeFile("assets/theme.css") + FORMULA_LIBRARY_SECTIONS_CSS;

/**
 * Proje yüklenirken eksik tema dosyalarını tamamlar.
 *
 * - `assets/theme.css` yoksa güncel CSS eklenir; varsa (özelleştirilmiş olabilir) dokunulmaz.
 * - `snippets/product-card.ei` her zaman güncel tutulur: section'lar onu `{% render %}` ile
 *   çağırdığı için eksik ya da eski kalırsa kart render edilemez.
 */
export function patchMissingFormulaLibraryCss(files: Record<string, string>, templateId: string | null | undefined): Record<string, string> {
  if (templateId !== "formula") return files;
  let next = files;
  const css = files["assets/theme.css"];
  if (css === undefined) next = { ...next, "assets/theme.css": FORMULA_THEME_CSS };
  if (next["snippets/product-card.ei"] !== FORMULA_PRODUCT_CARD_SNIPPET) {
    next = { ...next, "snippets/product-card.ei": FORMULA_PRODUCT_CARD_SNIPPET };
  }
  return next;
}
