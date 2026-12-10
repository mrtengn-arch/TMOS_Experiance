# WEB DEMO: Ride Play Elite "Deneyim" (ikas) devir notu

Son güncelleme: 10.12.2026. Kaynak repo: `mrtengn-arch/TMOS_Experiance` (public). Test sayfası: ikas test teması (editör kimliği `9ed9c8e9-39b3-4c48-be61-af8b19821ad9`, önizleme `kwv40-tripmate.myikas.com`). Canlı tema "Trip Mate 2026 geçiş" (`a1ec3945-…`): **kaydetmeden önce Murat'a sor.**

## 1. Amaç
- Ürün görselinin yanındaki **"Deneyimle"** düğmesi bir modal açar. Modalda boş çerçeve görseli içinde cihaz ekranının **canlı HTML kopyası** çalışır (görsel yüklemek gerekmez, ekran Canvas ile çizilir).
- Hero'da çerçeve görseli büyük, "Elite'i incele" yerine "Deneyimle" düğmesi. Parmak imleci (fare/dokunma), mobil uyumlu.
- Tema ve gece/gündüz yan listeden değil, **ürünün kendi menülerinden** seçilir (Ayarlar → Tema Seçimi / Renk ve Görünüm / Gece Modu), cihazdaki gibi.
- Ayrı: **Tema Galerisi** (Destek → Elite destek): her temanın başlığı, ana ekran önizlemesi, "Deneyimle" ve `.tmtheme` "İndir" bağlantısı (dosyalar ikas'a statik dosya olarak yüklenir; uzantı reddedilirse `.zip`; denenmedi).
- Demo senaryosu: hız değişir, sensörler pil/basınç uyarısı verir, pusula döner, rakım değişir, Kör Nokta açıksa ara sıra uyarı gelir. Menülerdeyken animasyon durur.

## 2. Mimari (nasıl çalışıyor)
- **ikas HTML Renderer bloğunda** (editörde "Link" ve "Mobile Link" alanları, ikisi de aynı) sadece küçük bir **yükleyici** durur (~358 karakter). Yükleyici `https://raw.githubusercontent.com/mrtengn-arch/TMOS_Experiance/main/hero.html` dosyasını çekip `#tm-gh-root` içine `innerHTML` ile koyar.
- `hero.html` (~250 KB, kaynak bu): CSS + hero + modal + çerçeve (base64 WebP, 19 KB) + motor kodu (base64, `#tm-xp-code` div'i). İçindeki gizli `<img src="x" onerror="…">` base64 kodu çözüp `<script>` olarak `document.head`'e ekler (`window.__tmxp` koruması).
- **Güncelleme akışı:** `hero.html` değişir → `git push origin main` → yaklaşık 5 dk içinde (raw önbelleği) test sayfası güncellenir. İkas'ta Kaydet gerekmez. Test: önizleme adresine `?r=N` ekle, sert yenile.
- Canlıya geçerken yükleyicideki `main` yerine **commit/etiket** yaz (her push canlıyı değiştirmesin). Bunun için ikas'ta bir kez kaydetmek gerekir.

## 3. ikas kısıtları (test edilmiş)
- HTML bloğunda `<script>` etiketi **çalışmaz**, iframe `srcdoc` **görünmez**. **Satır içi `onerror` çalışır**, `<style>` ve CSS `:target` modal çalışır. Bu yüzden motor yükleyici ile başlatılır.
- Modal `:target` ile açılır (`#tm2-deneyim`), kapatma `#tm2-kapat`; modal `.tm2` kapsayıcısının **kardeşi** olmalı (container-type/overflow kapsama sorunu).
- Alan tek satırlık `input`: satır sonları silinir (zararsız).
- Editördeki önizleme modalı açmıyor; gerçek test önizleme sekmesinde yapılır. ikas CDN değişikliği 2-3 dk geç yansıtabilir.
- Tarayıcı paneline Ctrl+V ile yapıştırma çalışmaz (pano görünmez). Alanları JS ile doldurmak gerekir: `HTMLInputElement.prototype.value` setter + `input`/`change` olayı, sonra Kaydet.
- Sandbox'tan ikas CDN'ine erişilemez; çerçeve bu yüzden koda gömüldü.
- GAS değerlendirildi: iframe + Google uyarı şeridi + modal sayfa üstüne açılamaz → gerek yok. Kaynak GitHub kalsın.

## 4. Dosyalar ve kaynaklar
- Repo: `hero.html` (yayın dosyası), bu `WEB_DEMO.md`.
- Çerçeve: `C:\Users\murat\Projects\M669_new\media\tema_screenshots\Frame.png` (3840×2160 şeffaf; ekran deliği x 993–2863, y 688–1594; kırpılmış 2626×1337 sürüm WebP gömülü, canvas ekranın %14.395/%23.335, genişlik %71.249, yükseklik %64.622).
- Referans ekranlar: aynı klasörde `01…14_*_3d_*.png`, `Frame.png`.
- Motor kaynakları repoda `src/`: `tm_engine.js` (Hibrit ana ekran çizimi), `tm_xp.js` (demo ve etkileşim), `assets_hibrit.js` (ikon maskeleri), `fonts_b64.json`, `build_hero.py` (eski v3 derleyici; v4/v5/v6 yükleyici ve çerçeve yaması elle üretildi, derleme betiği yeniden yazılacak), `hero_v2_kaynak.html` (kullanıcının özgün hero CSS'i).
- Cihaz çizim kaynağı (doğruluk kaynağı): `M669_new\rootfs\extres\tm\` (`tmapp.c`, `tm_hybrid.inc`, `tm_pages.inc`, `tm_ext_theme.inc`, `tools/hibrit/gen_hybrid_assets.py`). **Tahtalardan değil koddan taşınır.** HMAC gizli anahtarı (`tm_secret_masked.h`, `hmac_sha256.c`) buluta çekilmez.
- Doğrulama: x86 ana bilgisayar önizlemesi (`TM_SKIP_SERVICES=1 TM_THEME=<renk>,<night|day> TM_PREVIEW_SCREEN=home|settings|… TM_DEMO=1`), piksel farkı Hibrit gece ~3.06/255, gündüz ~2.63/255.

## 5. Durum
- Hibrit ana ekran (gece/gündüz, 12 renk paleti), demo animasyonu, rozetle gece/gündüz geçişi, parmak imleci, çerçeveli modal: **ikas test sayfasında çalışıyor.**
- Alt butonlar (Kamera, Parlaklık, Ses, Ride Play, Kayıtlar, Ayarlar) henüz tepki vermiyor.
- Diğer 6 tema yerleşimi (Enstrüman, Blok, Pusula, Classic, Sport HUD, Kronograf) taşınmadı.

## 6. Sıradaki işler
1. `hero.html`i `src/` kaynaklarından üreten derleme betiğini yeniden yaz (şimdilik v6 elle üretildi).
2. Sayfa/durum makinesi + dokunma alanları (1560×720 koordinatı, cihazla aynı). Sıra: Ayarlar kart sayfası (3×3) → Tema Seçimi → Renk ve Görünüm (Otomatik/Hep gece/Hep gündüz) → Gece Modu → Kör Nokta (+ara sıra BSD uyarısı). Kamera/Ride Play/Kayıtlar basit sahne, Parlaklık/Ses kaydırıcı (Murat onayı bekliyor).
3. Hero düğmesi: "Elite'i incele" yerine "Deneyimle", görseli büyüt (hero kodu `hero.html` içinde).
4. Telefon dikey: "telefonu yatır" ipucu veya büyütme.
5. Diğer 6 tema yerleşimini koddan taşı, her biri için cihaz önizlemesiyle karşılaştır.
6. Tema Galerisi sayfası + `.tmtheme` indirme bağlantıları.
7. Design canvas ("Temalar" sayfası, `88c8c9c1-0f62-41d7-aa63-394a64dde5d7`) 7 ana cihaz temasıyla güncellenir: eski sürümler (Hibrit_Zengin, YonB_Enstruman, YonC_Blok, Hibrit_DevPusula_S, Hibrit_KlasikKadran) yeniler onaylanınca silinir; cihazda olmayanlar sabit kalır. Neon_Sunset hangi temaya denk geliyor: **Murat'a sorulacak.**
8. Kullanım kılavuzu videoları (önce site): motor "sahne betiği"nden (dokun/bekle) deterministik kare üretip MP4 yapabilir. Tema paketi yükleme/etkinleştirme (web portal) ayrı video ister.

## 6b. Kurallar
- Firmware: Murat "derle" demeden imaj üretme; derleme yalnızca Murat'ın bilgisayarında (WSL `Tmapp_test`).
- Canlı temaya Murat'a sormadan kaydetme. Not/doküman yalnızca istenirse yazılır.
- Müşteriye dönük metinlerde olumlu dil; fiyat yok, rakip marka yok.

## 7. Açık sorular
- İkas statik dosya yüklemesi `.tmtheme` uzantısını kabul ediyor mu?
- GitHub erişilemezse yedek çözüm (canlıdan önce).
- Neon_Sunset eşlemesi (Sport HUD / Kronograf).
