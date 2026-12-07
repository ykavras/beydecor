# Beydecor — beydecor.com

Statik landing page (HTML/CSS/JS, build adımı yok). GitHub Pages'ten yayınlanır.

- `index.html` — Türkçe (varsayılan, `/`)
- `en/index.html` — İngilizce (`/en/`)
- `assets/` — CSS, JS, WebP görseller
- `CNAME`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html`

Metin değişikliği yaparken iki dil dosyasını birlikte güncelleyin; SSS metinleri hem görünür bölümde hem `FAQPage` JSON-LD içinde yer alır.

## Yerelde çalıştırma

```bash
python3 -m http.server 8080
```

## Yayın (GitHub Pages + Cloudflare)

1. Repo → Settings → Pages → *Deploy from a branch* → `main` / `(root)`.
2. Custom domain: `beydecor.com` (CNAME dosyası hazır), sonra *Enforce HTTPS*.
3. Cloudflare DNS (proxy **kapalı / DNS only** ile başlayın, sertifika çıkınca açılabilir):
   - `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` `www` → `<github-kullanıcı-adı>.github.io`
4. Google Search Console → Domain property → DNS TXT doğrulaması (Cloudflare) → `sitemap.xml` gönder.
