/**
 * @eidea/theme-formula — Formula teması.
 *
 * Section şablonları `sections/`, paylaşılan parçalar `snippets/`, tasarım varyantları
 * `designs/`, CSS `assets/` altında; bu modüller onları platforma sabitler ve fonksiyonlar
 * olarak sunar.
 */
export * from "./formulaTheme.js";
export { FORMULA_SECTION_DESIGNS } from "./formulaDesigns.js";
export {
  buildFormulaPages,
  formulaSectionFiles,
  patchStaleFormulaSectionContent,
  patchMissingFormula404Page,
  patchMissingFormulaCheckoutSuccessPage,
  patchStaleAccountPages,
  patchMissingFavoritesTab,
} from "./formulaPages.js";
