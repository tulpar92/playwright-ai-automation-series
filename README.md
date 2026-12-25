# Yapay Zekâ ile Test Otomasyonu Kurmak

Bu repo, Playwright, TypeScript ve Claude Code ile adım adım kurulan test otomasyonu makale serisinin proje kodunu içerir. Testler, otomasyon pratiği için hazırlanmış [Automation Exercise](https://automationexercise.com) sitesi üzerinde çalışır.

Kodun tamamı yapay zekâ tarafından yazılır; her değişiklik bir pull request ile incelenip birleştirilir.

## Makaleler

| # | Makale | Tag |
| --- | --- | --- |
| 1 | Yapay zekâ ile test otomasyonu kurmak: seriye giriş | – |
| 2 | Ortamı hazırlamak ve projeyi yapay zekâya kurdurmak | `makale-02` |

Seriye ortadan katılıyorsanız ilgili tag'den başlayabilirsiniz:

```bash
git clone https://github.com/tulpar92/playwright-ai-automation-series.git
cd playwright-ai-automation-series
git checkout makale-02
```

## Gereksinimler

- Node.js 22 veya üstü (LTS önerilir)
- Git

## Kurulum ve çalıştırma

```bash
npm ci
npx playwright install --with-deps chromium
npm test
```

| Komut | Ne yapar |
| --- | --- |
| `npm test` | Tüm testleri arka planda koşturur |
| `npm run test:headed` | Testleri tarayıcıyı göstererek koşturur |
| `npm run test:ui` | Playwright UI Mode'u açar |
| `npm run report` | Son koşumun HTML raporunu açar |

## Uyarı

Automation Exercise üçüncü tarafa ait bir demo sitedir. Kayıt ve sipariş adımlarında yalnızca uydurma bilgiler kullanın.
