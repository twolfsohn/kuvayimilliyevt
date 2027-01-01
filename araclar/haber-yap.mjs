/* icerik/site.json dosyasından sitenin içerik dosyalarını üretir: node araclar/haber-yap.mjs
   Normalde bunu Kulüp Yönetim Sistemi yapar. Elle çalıştırmak yalnızca araclar/uret.mjs ya da tasarım değişince gerekir. */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { uret, aciklamaYaz } from './uret.mjs';
const K = path.join(path.dirname(fileURLToPath(import.meta.url)), '..') + '/', P = JSON.parse(fs.readFileSync(K + 'icerik/site.json', 'utf8'));
fs.rmSync(K + 'docs/haber', { recursive: true, force: true }); fs.mkdirSync(K + 'docs/haber');
for (const [f, v] of Object.entries(uret(P, new Date().toISOString().slice(0, 10)))) fs.writeFileSync(K + f, v);
fs.writeFileSync(K + 'docs/index.html', aciklamaYaz(fs.readFileSync(K + 'docs/index.html', 'utf8'), P.ayar.aciklama));
console.log(P.haber.length, 'haber sayfası hazır');
