# Proje Geliştirme Standartları

Her adımda göz önünde bulundurulacak kurallar: fullstack tutarlılık, güvenlik, rate limit, sağlam API, temiz frontend, tekrar kullanılabilir componentler ve tek sorumluluklu fonksiyonlar.

---

## 1. Fullstack Tutarlılık

- **Tek tip veri modeli:** API'de dönen ve frontend'de kullandığın tipler aynı dilde tanımlı olsun (örn. shared `types/` veya monore'da `packages/types`). API response'ları bu tiplere uygun olsun; client'ta ayrı bir "API modeli" katmanı varsa sadece bu tiplerden türesin.
- **Hata ve durum sözleşmesi:** Tüm API hataları ortak bir formatta (örn. `{ code, message, details?, requestId? }`). Frontend'de tek bir `handleApiError` / error boundary ile yorumlansın; loading / error / empty state'ler her yerde aynı pattern'le (skeleton, toast, inline error).
- **Validation tek yerde, iki tarafta:** Şema (Zod/Valibot/Yup) tek kaynak olsun; hem API route'larında (server) hem formlarda (client) aynı şema ile validate et. Böylece "client'ta geçer, server'da patlar" uyumsuzluğu olmaz.
- **Env ve config:** API URL, feature flag, harici servis anahtarları env'den gelsin; client'ta sadece `NEXT_PUBLIC_*` kullanılsın. Hassas hiçbir şey client bundle'a girmesin.

---

## 2. Veri Güvenliği

- **Authentication & session:** Token'lar httpOnly cookie'de; XSS'ten korunmak için sensitive data cookie'de, gerekmedikçe client'a taşınmasın. CSRF için SameSite cookie + gerekirse token/header.
- **Authorization:** Her hassas endpoint'te "bu kullanıcı bu kaynağa erişebilir mi?" kontrolü (role/resource bazlı). Sadece "giriş yapmış mı?" yetmez; "bu yorumu silebilir mi?" gibi kontroller her zaman server'da.
- **Input validation & sanitization:** Tüm kullanıcı girdisi (query, body, param) şema ile validate edilsin; string'ler XSS/NoSQL/SQL injection'a karşı escape/parameterize. Rich text varsa allowlist HTML veya markdown-only işlensin.
- **Output:** Hassas alanlar (email, internal ID, debug bilgisi) response'ta gereksiz dönmesin. Error mesajları kullanıcıya generic, log'lara detaylı.
- **CORS & headers:** Production'da origin kısıtlaması; güvenlik başlıkları (CSP, X-Frame-Options, HSTS) next.config veya middleware ile.
- **Secrets:** API key, DB URL vb. env'de; asla commit'lenmesin. Server-only modüllerde kullanılsın.

---

## 3. Rate Limiting ve Kötüye Kullanım

- **Katmanlı limit:**
  - Global: IP bazlı (örn. 100 req/dk).
  - Endpoint bazlı: Login 5/dk, yorum yazma 10/dk gibi.
  - Kullanıcı bazlı: Auth'lu kullanıcı için daha yüksek limit, abuse'da tek tek kısılabilir.
- **Strateji:** Sliding window veya token bucket; Redis/Upstash gibi ortak state ile (serverless'ta özellikle önemli). 429 dönerken `Retry-After` header'ı ver.
- **Spam / bot:** Yorum ve form submit'lerde captcha veya honeypot; gerekirse şüpheli IP'ler için ek doğrulama.
- **Loglama:** Rate limit aşımları ve şüpheli pattern'ler log'lansın (PII'sız); ileride analiz ve alert için.

---

## 4. Sağlam (Robust) API Endpoint'leri

- **HTTP semantiği:** GET idempotent ve cache'lenebilir; mutation'lar POST/PUT/PATCH/DELETE. Doğru status code: 200/201/204/400/401/403/404/429/500. Body'de her zaman tutarlı format (success: `{ data }`, error: `{ code, message, ... }`).
- **Idempotency:** Ödeme veya "tek seferlik iş" varsa idempotency key (header) ile aynı isteğin tekrarı aynı sonucu dönsün.
- **Versioning:** URL prefix (`/api/v1/`) veya header; breaking change'de yeni versiyon, eski destek süresi belli olsun.
- **Validation:** Body/query/param için tek şema; 400 + hangi alanda hata olduğu (örn. `details: [{ path: ['email'], message: '...' }]`).
- **Logging & izlenebilirlik:** Her request için `requestId` (veya correlation id); log'larda bu ID ile trace. Error'larda stack server'da log'lansın, client'a sadece requestId (opsiyonel) dönsün.
- **Timeout & dış servisler:** Harici API (Places, Directions) çağrıları timeout'lu; hata durumunda fallback veya anlamlı mesaj. Circuit breaker ileride düşünülebilir.
- **Pagination:** Liste endpoint'leri cursor veya offset+limit; max limit sınırı ve tutarlı `nextCursor`/`hasMore` sözleşmesi.

---

## 5. Frontend Dizin Yapısı ve Temizlik

- **Tahmin edilebilir yerleşim:**
  - `app/`: route'lar ve layout'lar (mümkün olduğunca ince; logic dışarıda).
  - `components/`: UI building block'ları (ui/, layout/, domain-specific alt klasörleri).
  - `lib/` veya `utils/`: helpers, API client, constants.
  - `hooks/`: tekrar kullanılan hook'lar.
  - `types/`: shared TypeScript tipleri (API ile uyumlu).
  - `styles/`: global ve theme (Tailwind config burada veya root'ta).
- **Barrel (index) kullanımı:** Her klasör dışarıya `index.ts` ile tek noktadan export etsin; import path'ler kısa ve tutarlı olsun (`@/components/ui/Button` gibi).
- **Dosya boyutu:** Tek dosya çok büyüyorsa (ör. 300+ satır) mantıksal parçalara böl: aynı feature için `Feature.tsx` + `FeatureList.tsx` + `useFeature.ts` gibi.
- **Co-location:** Route'a özel component'ler `app/(routes)/...` altında `_components/` ile tutulabilir; genel kullanımda olanlar `components/` altında.

### Örnek dizin yapısı

```
app/
  (auth)/
  (main)/
  layout.tsx, page.tsx
components/
  ui/          # Button, Input, Card, Modal
  layout/      # Header, Footer, PageContainer
  map/         # Map, Marker, RoutePolyline
  facility/    # FacilityCard, FacilityDetails
hooks/
lib/
  api/         # client, endpoints, types
  validation/  # schemas
types/
```

---

## 6. Tekrar Kullanılabilir (Reusable) Component'ler

- **Sözleşme (contract):** Her component'in public API'si net: props (tip, required/optional, default). Gereksiz prop drilling yerine composition (children, render props veya slot'lar).
- **Tek iş:** Bir component tek bir görsel/davranış sorumluluğu taşısın (örn. `Button` sadece tıklanabilir öğe; "kaydet ve yönlendir" logic'i üst sayfada veya hook'ta).
- **Varyasyonlar:** Farklı görünümler prop ile (variant, size) veya theme'den; mümkünse aynı component'ten türeyen farklı kullanımlar, kopyala-yapıştır component'ler değil.
- **Erişilebilirlik:** Klavye, focus, ARIA (button/link ayrımı, form label). Ortak component'lerde bunlar varsayılan olsun.
- **Test & dokümantasyon:** Kritik component'ler için birer kullanım örneği (Storybook veya doc sayfası) düşünülürse ileride refactor güvenli olur.

---

## 7. Tek Sorumluluk ve Fonksiyon Tasarımı

- **Fonksiyon:** Tek bir soyut işi yapsın (örn. "tarihi formatla", "mesafe hesapla", "API'den tesis listesi al"). İsim bu işi anlatsın; "ve" gerekiyorsa parçalara böl.
- **Saf fonksiyon tercihi:** Aynı girdi → aynı çıktı; side effect yok. Side effect'ler (API çağrısı, localStorage, navigate) çağıran katmanda (hook, action, event handler) toplansın; pure helper'lar kolay test edilir.
- **Dosya boyutu:** Bir dosyada tek bir "public" fonksiyon veya tek bir component; ilişkili private helper'lar aynı dosyada veya ayrı `utils` dosyasında. Çok büyüyen modüller parçalansın.
- **Bağımlılık:** Fonksiyonlar mümkün olduğunca dışarıdan inject edilsin (örn. API client parametreyle); test'te mock'lanabilsin.
- **Error handling:** Hata fırlatan yer ile yakalayan yer ayrı olsun; business logic içinde try/catch karmaşası yerine "throw et, boundary'de veya API layer'da yakala".

---

## 8. Özet Kontrol Listesi (Her PR / Özellik İçin)

- [ ] API: Validation, tek tip hata formatı, doğru HTTP status, rate limit düşünüldü mü?
- [ ] Güvenlik: Auth/authorization, input sanitization, hassas veri client'a sızmıyor mu?
- [ ] Frontend: Yeni component nereye gitti, barrel export var mı, import path tutarlı mı?
- [ ] Component: Tek sorumluluk, net props, tekrar kullanılabilir mi?
- [ ] Fonksiyon: Tek iş, mümkünse saf, test edilebilir mi?
- [ ] Tip: API ve client aynı tip kaynağından mı besleniyor?
