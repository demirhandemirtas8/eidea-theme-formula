#!/usr/bin/env node
/**
 * Tema kaynak dosyalarını (sections/, snippets/, designs/, assets/) tek bir TypeScript
 * modülüne (`src/generated/files.ts`) gömer.
 *
 * Neden üretilmiş modül: paket hem Node'da (tsx ile çalışan sunucular) hem de tarayıcı
 * paketinde (Vite ile derlenen Studio) kullanılıyor; çalışma anında dosya sisteminden okumak
 * her ortamda mümkün değil. Bu yüzden `.ei`/`.css` dosyaları kaynaktır, üretilmiş modül ise
 * onların birebir kopyasıdır ve depoya commit edilir.
 *
 *   node scripts/build-files.mjs          → src/generated/files.ts'i yeniden yazar
 *   node scripts/build-files.mjs --check  → kaynak dosyalarla uyuşmuyorsa çıkış kodu 1
 *
 * Her kaynak dosya tek bir satır sonuyla biter; bu son "\n" içeriğe dahil edilmez.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE_DIRS = ["assets", "designs", "sections", "snippets"];
const OUTPUT = join(ROOT, "src/generated/files.ts");

function collect() {
  const files = [];
  for (const dir of SOURCE_DIRS) {
    for (const name of readdirSync(join(ROOT, dir)).sort()) {
      if (!name.endsWith(".ei") && !name.endsWith(".css")) continue;
      const path = `${dir}/${name}`;
      const raw = readFileSync(join(ROOT, path), "utf8");
      if (raw.includes("\r")) throw new Error(`${path}: CRLF satır sonu kullanılamaz`);
      if (!raw.endsWith("\n")) throw new Error(`${path}: dosya tek bir satır sonuyla bitmeli`);
      files.push([path, raw.slice(0, -1)]);
    }
  }
  return files;
}

export function renderModule() {
  const entries = collect().map(([path, content]) => `  ${JSON.stringify(path)}: ${JSON.stringify(content)},`);
  return [
    "// Bu dosya scripts/build-files.mjs tarafından üretilir; elle düzenlemeyin.",
    "// Kaynak: sections/, snippets/, designs/, assets/ altındaki dosyalar.",
    "export const THEME_SOURCE_FILES: Readonly<Record<string, string>> = {",
    ...entries,
    "};",
    "",
  ].join("\n");
}

const expected = renderModule();
if (process.argv.includes("--check")) {
  let current = "";
  try {
    current = readFileSync(OUTPUT, "utf8");
  } catch {
    current = "";
  }
  if (current !== expected) {
    console.error("src/generated/files.ts kaynak dosyalarla uyuşmuyor: `node scripts/build-files.mjs` çalıştırın.");
    process.exit(1);
  }
  console.log("src/generated/files.ts güncel.");
} else {
  writeFileSync(OUTPUT, expected);
  console.log(`src/generated/files.ts yazıldı.`);
}
