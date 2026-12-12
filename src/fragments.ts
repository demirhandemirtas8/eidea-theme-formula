/**
 * Section dosyalarında tekrar eden parçalar.
 *
 * `.ei`/`.css` kaynak dosyalarında `@{ad argüman ...}` biçimindeki yer tutucular, tema modülü
 * yüklenirken buradaki fonksiyonların çıktısıyla değiştirilir (`resolveFragments`). Bu bir EI
 * etiketi değildir: platforma giden section metninde yer tutucu kalmaz, yalnız çözülmüş içerik
 * bulunur. Böylece aynı şema alanları ve ikonlar 40+ section'da kopyalanmadan tek yerden gelir.
 *
 *   @{sectionSpacingSchemaFields}   boşluk/gizleme ayarları (platform ortak, @eidea/theme-kit)
 *   @{sectionSpacingStyle}          bu ayarların inline style karşılığı
 *   @{sectionVisibilityClass}       mobil/masaüstü gizleme sınıfları
 *   @{revealAnimationSchemaField}   "Görünürken Animasyon" seçimi
 *   @{revealAnimationClass}         seçimin CSS sınıfı
 *   @{imageEffectSchemaFields}      görsel saydamlık/bulanıklık/kaplama ayarları
 *   @{imageEffectOverlay <kapsam>}  kaplama katmanı (kapsam: section.settings | block.settings)
 *   @{imageEffectStyleAssign <kapsam> <değişken>}  görsel efektlerini tek bir style değişkenine atar
 *   @{navIcon <ad>}                 satır içi SVG ikon (search, account, cart, close, heart, menu)
 *   @{socialIconCase}               sosyal ağ ikonları için {% case %} bloğu
 */
import { sectionSpacingSchemaFields, sectionSpacingStyle, sectionVisibilityClass } from "@eidea/theme-kit";

/** Görsel içeren section'ların (Hero, vitrinler, slider) ortak görsel efekti ayarları. */
function imageEffectSchemaFields(): string {
  return `
    { "type": "range", "id": "image_opacity", "label": "Görsel Saydamlığı", "min": 20, "max": 100, "step": 5, "default": 100 },
    { "type": "range", "id": "image_blur", "label": "Bulanıklık", "min": 0, "max": 20, "step": 1, "default": 0 },
    { "type": "range", "id": "image_grayscale", "label": "Siyah-Beyaz", "min": 0, "max": 100, "step": 5, "default": 0 },
    { "type": "range", "id": "image_brightness", "label": "Parlaklık", "min": 40, "max": 160, "step": 5, "default": 100 },
    { "type": "color", "id": "image_overlay_color", "label": "Kaplama Rengi", "default": "#000000" },
    { "type": "range", "id": "image_overlay_opacity", "label": "Kaplama Yoğunluğu", "min": 0, "max": 80, "step": 5, "default": 0 }`;
}

/**
 * Görsel efektlerini `image_tag`'in style argümanına verilebilecek tek bir değişkene atar.
 * Filtre argümanları iç içe `{{ }}` kabul etmediği için değer önce `{% assign %}` + `append`
 * zinciriyle hesaplanır, sonra çıplak değişken olarak geçirilir. `varName` çağrı yerinde
 * benzersiz olmalıdır.
 */
function imageEffectStyleAssign(prefix: string, varName: string): string {
  return `{%- assign ${varName}_opacity = ${prefix}.image_opacity | default: 100 -%}{%- assign ${varName}_blur = ${prefix}.image_blur | default: 0 -%}{%- assign ${varName}_grayscale = ${prefix}.image_grayscale | default: 0 -%}{%- assign ${varName}_brightness = ${prefix}.image_brightness | default: 100 -%}{%- assign ${varName} = 'opacity:' | append: ${varName}_opacity | append: '%;filter:blur(' | append: ${varName}_blur | append: 'px) grayscale(' | append: ${varName}_grayscale | append: '%) brightness(' | append: ${varName}_brightness | append: '%)' -%}`;
}

/** Kaplama katmanı; yoğunluk 0 ise hiç render edilmez. */
function imageEffectOverlay(prefix: string): string {
  return `{% if ${prefix}.image_overlay_opacity > 0 %}<div class="formula-image-overlay" style="background:{{ ${prefix}.image_overlay_color | default: '#000000' }};opacity:{{ ${prefix}.image_overlay_opacity | default: 0 }}%"></div>{% endif %}`;
}

/**
 * "Görünürken canlan" animasyonu. Varsayılan "none": seçilmediği sürece section
 * `formula-reveal--none` sınıfıyla tam görünür kalır, ek boyama maliyeti yoktur. Header,
 * footer ve duyuru çubuğuna bilinçli olarak eklenmez (her sayfada tekrar eden öğenin
 * kaybolup belirmesi LCP'yi ve sayfa geçişini bozar).
 */
function revealAnimationSchemaField(): string {
  return `
    { "type": "select", "id": "reveal_animation", "label": "Görünürken Animasyon", "default": "none",
      "info": "Sayfa kaydırılıp section görünür olduğunda oynar, ilk açılış hızını etkilemez.",
      "options": [
        { "label": "Yok", "value": "none" },
        { "label": "Belirerek gelsin", "value": "fade" },
        { "label": "Aşağıdan gelsin", "value": "up" },
        { "label": "Soldan gelsin", "value": "left" },
        { "label": "Sağdan gelsin", "value": "right" },
        { "label": "Yakınlaşarak gelsin", "value": "zoom" }
      ]
    }`;
}

/** `reveal_animation` ayarının section'ın kök etiketine eklenen sınıfları. */
function revealAnimationClass(): string {
  return ` formula-reveal formula-reveal--{{ section.settings.reveal_animation | default: 'none' }}`;
}

const NAV_ICON_PATHS: Record<string, string> = {
  search: `<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>`,
  account: `<circle cx="12" cy="8" r="4"/><path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7"/>`,
  cart: `<circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.5 3h2l2.4 12.3a2 2 0 0 0 2 1.7h8.2a2 2 0 0 0 2-1.6L21 8H6"/>`,
  close: `<path d="M6 6l12 12M18 6L6 18"/>`,
  heart: `<path d="M12 20.5s-7.5-4.6-10-9.3C.4 7.6 2.4 4 6 4c2 0 3.6 1.1 6 3.6C14.4 5.1 16 4 18 4c3.6 0 5.6 3.6 4 7.2-2.5 4.7-10 9.3-10 9.3Z"/>`,
  menu: `<path d="M3 6h18M3 12h18M3 18h18"/>`,
};

/** Satır içi SVG ikon: ağ isteği yok, rengini `currentColor` ile bağlantıdan alır. */
function navIcon(kind: string): string {
  const path = NAV_ICON_PATHS[kind];
  if (path === undefined) throw new Error(`Formula: bilinmeyen ikon "${kind}"`);
  return `<svg class="formula-nav__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

const SOCIAL_ICON_PATHS: Record<string, string> = {
  Instagram: `<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/>`,
  Facebook: `<path d="M13.5 21v-7.6h2.6l.4-3h-3v-1.9c0-.9.2-1.5 1.5-1.5h1.6V4.2C15.9 4.1 15 4 14 4c-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2v3h2.6V21h3.7Z" fill="currentColor"/>`,
  TikTok: `<path d="M14.7 3c.3 2 1.7 3.5 3.6 3.8v2.5c-1.4 0-2.6-.4-3.6-1.1v6c0 3.1-2.5 5.4-5.5 5.2-2.8-.2-4.9-2.5-4.8-5.4.1-2.7 2.3-4.9 5.1-4.9.3 0 .5 0 .8.1v2.6a2.6 2.6 0 1 0 1.9 2.5V3h2.5Z" fill="currentColor"/>`,
  YouTube: `<rect x="2.5" y="5.5" width="19" height="13" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10.3 9.6l5 2.4-5 2.4V9.6Z" fill="currentColor"/>`,
  X: `<path d="M4 4l7 8.4L4.4 20H6.6l5.7-6.4L16.8 20H20l-7.4-8.9L19.8 4h-2.2l-5.2 5.9L8.3 4H4Z" fill="currentColor"/>`,
  Pinterest: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9.5 19c.5-1.8 1.4-5.5 1.4-5.5m0 0c-.3-.6-.4-1.9.3-2.9.9-1.3 3-1 3.3.6.2 1-.4 2.3-1 3.1-.6.8.1 1.8 1 1.8 1.7 0 2.9-2.2 2.9-4.2 0-2.2-1.7-3.9-4.2-3.9-3 0-4.7 2.1-4.7 4.4 0 .8.3 1.6.7 2.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
  WhatsApp: `<path d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.7-1.2A9 9 0 1 0 12 3Zm5.2 12.7c-.2.6-1.2 1.1-1.7 1.2-.4.1-1 .1-1.6-.1-.4-.1-.9-.3-1.5-.6-2.7-1.2-4.4-3.9-4.5-4.1-.1-.2-1.1-1.4-1.1-2.7 0-1.3.7-1.9.9-2.1.2-.2.5-.3.6-.3h.5c.2 0 .4 0 .6.4.2.5.7 1.8.8 1.9.1.1.1.3 0 .5-.1.2-.2.3-.3.5-.2.2-.3.3-.5.5-.2.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.5 1.5.3.1.5.1.6-.1.2-.2.7-.8.9-1 .2-.3.4-.2.6-.1.2.1 1.5.7 1.8.8.3.1.4.2.5.3 0 .1 0 .6-.2 1.2Z" fill="currentColor"/>`,
};
const SOCIAL_ICON_FALLBACK = `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M9 12h6M12 9v6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`;

/**
 * Platform adı (`block.settings.platform`) ancak render sırasında bilindiği için ikon TS'te
 * seçilemez; her platform için bir `{% when %}` dalı olan tek bir `{% case %}` bloğu üretilir.
 */
function socialIconCase(): string {
  return (
    `{% case block.settings.platform %}` +
    Object.entries(SOCIAL_ICON_PATHS)
      .map(([platform, path]) => `{% when "${platform}" %}<svg class="formula-footer__social-icon" viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`)
      .join("") +
    `{% else %}<svg class="formula-footer__social-icon" viewBox="0 0 24 24" aria-hidden="true">${SOCIAL_ICON_FALLBACK}</svg>{% endcase %}`
  );
}

const FRAGMENTS: Record<string, (args: string[]) => string> = {
  sectionSpacingSchemaFields: () => sectionSpacingSchemaFields(),
  sectionSpacingStyle: () => sectionSpacingStyle(),
  sectionVisibilityClass: () => sectionVisibilityClass(),
  revealAnimationSchemaField: () => revealAnimationSchemaField(),
  revealAnimationClass: () => revealAnimationClass(),
  imageEffectSchemaFields: () => imageEffectSchemaFields(),
  imageEffectOverlay: ([prefix]) => imageEffectOverlay(requireArg(prefix, "imageEffectOverlay")),
  imageEffectStyleAssign: ([prefix, varName]) =>
    imageEffectStyleAssign(requireArg(prefix, "imageEffectStyleAssign"), requireArg(varName, "imageEffectStyleAssign")),
  navIcon: ([kind]) => navIcon(requireArg(kind, "navIcon")),
  socialIconCase: () => socialIconCase(),
};

function requireArg(value: string | undefined, fragment: string): string {
  if (value === undefined) throw new Error(`Formula: @{${fragment}} argümanı eksik`);
  return value;
}

/** `@{ad argüman ...}` yer tutucularını çözer; bilinmeyen bir ad hata verir. */
export function resolveFragments(source: string, file: string): string {
  return source.replace(/@\{([^}]*)\}/g, (_match, body: string) => {
    const [name, ...args] = body.trim().split(/\s+/);
    const fragment = name === undefined ? undefined : FRAGMENTS[name];
    if (fragment === undefined) throw new Error(`Formula: ${file} içinde bilinmeyen parça @{${body}}`);
    return fragment(args);
  });
}
