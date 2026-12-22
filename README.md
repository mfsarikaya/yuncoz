# Yün Çöz

Phaser 3 ile yazılmış örgü çözme bulmacası. Derleme adımı yok; oyun `public/index.html` içinde.

## Yerelde çalıştırma

    npm install
    npm run dev

## Cloudflare'de yayınlama

1. Cloudflare panelinde **Workers & Pages → Create application → GitHub** yolunu izle ve bu depoyu seç.
2. Proje adı `yuncoz` olsun (`wrangler.jsonc` içindeki `name` ile aynı olmazsa derleme hata verir).
3. Build command boş, deploy command `npx wrangler deploy`.
4. **Save and Deploy**. Bundan sonra `main` dalına her push otomatik yayınlanır.

Panel yerine komut satırı: `npx wrangler login`, ardından `npm run deploy`.

## Dosyalar

- `public/`: oyun, ikonlar, paylaşım görseli (`og.png`) ve Phaser
- `public/art.js`: telif süresi dolmuş tabloların 8 renkli ilmek ızgaraları
- `public/levels.js`: 1-200. bölümlerin önceden sınanmış makara dizilişleri. Bölüm üretimi (`levelDef` ve çağırdıkları) değişirse yeniden hesaplanmalı
- `src/worker.js`: paylaşım etiketlerindeki adresleri sitenin alan adına göre tamamlar
- `wrangler.jsonc`: Cloudflare ayarları
