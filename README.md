# @eidea/theme-formula

Eidea Studio'nun **Formula** teması: klinik/minimal cilt bakımı estetiğinden ilham alan,
platformun en kapsamlı e-ticaret temalarından biri. Bu repo açık kaynaktır; amacı EI şablon
dilini öğrenmek isteyen geliştiricilere gerçek, çalışan bir referans olmaktır.

## Klasör yapısı

```
sections/          Her section bir dosya: HTML + EI markup ve {% schema %} bloğu
  hero.ei
  faq.ei
  ...              (43 section)
snippets/
  product-card.ei  Birden fazla section'ın {% render %} ile çağırdığı ürün kartı
designs/
  nav-header-centered.ei   "Tasarım Değiştir" ile seçilen alternatif header düzeni
assets/
  theme.css        Renk/yazı tipi değişkenleri ve çekirdek section stilleri
  sections.css     Kütüphane section'larının stilleri
src/
  formulaTheme.ts  Dosyaları yükleyip platforma sabit olarak sunar
  fragments.ts     Section'larda tekrar eden parçalar (@{...}, aşağıda)
  formulaPages.ts  Yeni projenin sayfa iskeleti + eski projeleri güncel tutan yamalar
  formulaDesigns.ts  "Tasarım Değiştir" kataloğu
  generated/files.ts Üretilmiş dosya: yukarıdaki .ei/.css dosyalarının birebir kopyası
scripts/
  build-files.mjs  generated/files.ts'i üretir / doğrular
```

Section tipi dosya adından gelir: `sections/faq.ei` → `faq`. Ürün, koleksiyon, sepet, ödeme,
arama, hesap ve giriş/kayıt sayfalarının section'ları tüm temalarda ortaktır ve platformun
`@eidea/theme-kit` paketinde yaşar; bu repoda yalnız Formula'ya özgü section'lar vardır.

## Bir section dosyasının anatomisi

Her `.ei` dosyası iki parçadan oluşur: render edilen markup ve Studio'nun ayar panelini
tanımlayan `{% schema %}` JSON bloğu. `sections/text-block.ei`'nin kısaltılmış hali:

```liquid
<section class="formula-text-block formula-text-block--{{ section.settings.text_align | default: 'center' }}">
  {% if section.settings.title != blank %}
    <h2 class="formula-text-block__title">{{ section.settings.title | escape }}</h2>
  {% endif %}
  {% if section.settings.body != blank %}
    <div class="formula-text-block__body">{{ section.settings.body }}</div>
  {% endif %}
</section>

{% schema %}
{
  "name": "Formula Yazı Bloğu",
  "settings": [
    { "type": "text", "id": "title", "label": "Başlık (ops.)", "default": "Az bileşen, yüksek standart" },
    { "type": "richtext", "id": "body", "label": "Gövde Metni", "default": "..." },
    { "type": "select", "id": "text_align", "label": "Metin Hizası", "default": "center",
      "options": [{ "label": "Sol", "value": "left" }, { "label": "Orta", "value": "center" }] }
  ],
  "presets": [{ "name": "Formula Yazı Bloğu" }]
}
{% endschema %}
```

- **Ayarlar**: `"settings"` dizisindeki her alan Studio'nun sağ panelinde otomatik bir form
  alanı olur; şablonda `section.settings.<id>` ile okunur. Section'larda sabit metin ya da
  renk yoktur, hepsi ayarlardan gelir (`| default: ...` ile güvenli varsayılan).
- **Kullanıcı metni**: düz metin alanları `| escape` ile basılır; `richtext` alanları HTML
  içerdiği için escape edilmez.

### Block'lar (tekrarlanan alt öğeler)

SSS soruları, slider slaytları, menü öğeleri gibi tekrarlanan öğeler block'tur. Şemada
`"blocks"` altında tanımlanır, şablonda döngüyle gezilir (`sections/faq.ei`):

```liquid
{% for block in section.blocks %}
  {% if block.type == "question" %}
    <details class="formula-faq__item">
      <summary>{{ block.settings.question | default: "Soru" | escape }}</summary>
      <p>{{ block.settings.answer | default: "Cevap" | escape }}</p>
    </details>
  {% endif %}
{% endfor %}
```

`"presets"` içindeki `blocks`, section sayfaya ilk eklendiğinde gelen örnek içeriktir.

### Snippet'ler: `{% render %}`

Ürün kartı markup'ı tek yerde (`snippets/product-card.ei`) tanımlıdır; section'lar onu
argümanlarla çağırır. `render` argümanları filtre zinciri kabul etmez, bu yüzden biçimlenmiş
değer önce `assign` ile hesaplanır (`sections/related-products.ei`):

```liquid
{% assign related_price = p.price | money %}
{% render 'product-card', url: p.url, image: related_image, name: p.title, price_formatted: related_price %}
```

Snippet, çağıran section'ın değişkenlerinin bir kopyasını ve geçirilen argümanları görür;
snippet içinde yapılan `assign` çağıran section'a geri sızmaz.

### Görseller

Görseller `image_tag` filtresiyle basılır; filtre verilen genişliklerden `srcset` ve `sizes`
üretir, görseli tembel yükler (`loading="lazy"`). Argümanlar sırasıyla: alt metni, `sizes`,
öncelik (`true`/`'lcp'` ise ilk ekran görseli gibi hemen ve yüksek öncelikle yüklenir) ve
genişlik listesi:

```liquid
{{ image | image_tag: name, '(max-width: 749px) 60vw, 25vw', false, '350,525,700' }}
```

## `@{...}` parçaları

Bazı şema alanları ve markup parçaları 40'a yakın section'da aynıdır (boşluk ayarları,
"Görünürken Animasyon" seçimi, ikonlar). Bunlar kopyalanmak yerine yer tutucuyla yazılır:

```liquid
<section class="formula-faq@{revealAnimationClass}@{sectionVisibilityClass}" style="@{sectionSpacingStyle}">
...
    { "type": "text", "id": "title", "label": "Başlık" },@{revealAnimationSchemaField},@{sectionSpacingSchemaFields}
```

`@{...}` bir EI etiketi değildir. Tema modülü yüklenirken `src/fragments.ts`'teki karşılığıyla
değiştirilir; platforma giden section metninde yer tutucu kalmaz. Parçaların tam listesi
`src/fragments.ts`'in başındadır.

## CSS

`assets/theme.css` `--color-*` ve `--font-*` değişkenlerini tanımlar; Tema Ayarları panelinde
seçilen renk ve yazı tipleri render sırasında bu değişkenlerin üzerine yazılır. Section'lar
renkleri doğrudan değil bu değişkenlerle kullanır. Projeye yazılan `assets/theme.css`,
`theme.css` + `sections.css` birleşimidir.

## Dosyayı düzenledikten sonra

`.ei`/`.css` dosyaları kaynaktır. Paket hem Node sunucularında hem tarayıcıda (Studio)
kullanıldığı için çalışma anında dosya sisteminden okunmaz; içerik `src/generated/files.ts`'e
gömülür. Bir dosyayı değiştirdikten sonra:

```sh
node scripts/build-files.mjs          # generated/files.ts'i yeniden üretir
node scripts/build-files.mjs --check  # kaynak ile üretilmiş dosya aynı mı?
```

Her kaynak dosya tek bir satır sonuyla biter; bu son satır sonu içeriğe dahil edilmez.

## Bağımlılıklar

Bu repo [eidea-studio](https://github.com/demirhandemirtas8/eidea-studio) monorepo'suna
`packages/themes/formula` altında git submodule olarak bağlanır. `@eidea/theme-kit`
(ortak sayfalar, boşluk/gizleme ayarları) ve `@eidea/ei-engine` (şablonları render eden
motor) monorepo'da yaşar; bu repo tek başına derlenip çalıştırılamaz, okuma ve öğrenme
amaçlıdır.
