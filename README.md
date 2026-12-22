# Sokaktan Daha Güzel Yarınlara

Etimesgut Belediyesi proje sahipliğinde, Ankara Kalkınma Ajansı desteğiyle
yürütülen **"Sokaktan Daha Güzel Yarınlara"** sosyal kalkınma projesinin
yenilenmiş web sitesi.

Eski statik HTML sitesinin (2017) içeriği korunarak Next.js 15 (App Router)
ile yeniden yazılmıştır.

## İçerik

- `src/lib/content.ts` — Tüm metinler, haberler, basın linkleri ve galeri
  verileri tek dosyada toplanmıştır. Yeni haber eklemek için `news`
  dizisine yeni bir öğe ekleyip `public/images/haber1/` altına görselleri
  koymanız yeterli.
- `public/images/` — Orijinal siteden aktarılan ve web için optimize
  edilmiş (maks. 1600px, %72 kalite) fotoğraflar.

## Eski URL uyumluluğu

`next.config.mjs` içinde eski statik site URL'leri için kalıcı yönlendirmeler
vardır:

| Eski                | Yeni                    |
| ------------------- | ----------------------- |
| `/index.html`       | `/`                     |
| `/haberler.html`    | `/haberler`             |
| `/haber1.html`      | `/haberler/haber1`      |
| `/haber2.html`      | `/haberler/haber2`      |
| `/haber3.html`      | `/haberler/haber3`      |

## Geliştirme

```bash
npm install
npm run dev
```

## Üretim / Vercel

```bash
npm run build
vercel --prod
```
