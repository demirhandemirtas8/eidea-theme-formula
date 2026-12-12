/**
 * "Tasarım Değiştir" kataloğu: bir section'ın Studio'da seçilebilen alternatif düzenleri.
 *
 * - `nav-header`: platformun genel kataloğu Formula'nın `.formula-nav` CSS yapısıyla
 *   eşleşmediği için Formula'ya özgü iki varyant sunulur.
 * - `footer-menu`: boş dizi, "Tasarım Değiştir" bölümünü gizler (footer'ın logo vb.
 *   seçenekleri kendi ayarlarındadır).
 * - Diğerleri platformun genel varyantlarını kullanır.
 */
import { SECTION_DESIGNS, type SectionDesignOption } from "@eidea/theme-kit";
import { FORMULA_NAV_HEADER, FORMULA_NAV_HEADER_CENTERED } from "./formulaTheme.js";

export const FORMULA_SECTION_DESIGNS: Record<string, SectionDesignOption[]> = {
  "nav-header": [
    { id: "classic", name: "Klasik — Sol Logo", content: FORMULA_NAV_HEADER },
    { id: "centered", name: "Ortalı Logo", content: FORMULA_NAV_HEADER_CENTERED },
  ],
  "footer-menu": [],
  // Bu section'lar temaya özgü CSS sınıflarına bağlı değil; genel varyantlar olduğu gibi geçerli.
  "main-search": SECTION_DESIGNS["main-search"],
  "main-collection": SECTION_DESIGNS["main-collection"],
  "main-brand": SECTION_DESIGNS["main-brand"],
};
