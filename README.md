# İTÜ Randıman — Post & Reels Fikir Havuzu (GitHub Pages + Google Drive)

Ekip üyelerinin telefon veya bilgisayardan 15 saniyede post/Reels fikri göndermesi ve mevcut fikir havuzunu filtreleyip çekim seçmesi için sunucusuz, %100 ücretsiz web arayüzü.

- **Google Drive Tablosu:** [Post ve Reels Fikir Havuzu (26-27)](https://docs.google.com/spreadsheets/d/1kyseBEuLI3OXshclKqT-wZ5Xcb-_0IIcP86AC2T8MJA/edit)

## 2 Dakikalık Kurulum

### 1. Google Apps Script Köprüsünü Yayınla
1. Drive'daki **Post ve Reels Fikir Havuzu (26-27)** tablosunu aç.
2. Üst menüden **Uzantılar (Extensions) → Apps Script** tıkla.
3. Açılan editördeki her şeyi silip bu klasördeki `apps_script.gs` içeriğini yapıştır ve kaydet (`Ctrl+S`).
4. Sağ üstten **Dağıt (Deploy) → Yeni dağıtım (New deployment)** tıkla.
5. Tür olarak **Web uygulaması (Web app)** seç:
   - **Yürütme (Execute as):** `Ben (Me)`
   - **Erişim (Who has access):** `Herkes (Anyone)`
6. **Dağıt** de, Google izin ekranında onayla ve çıkan `https://script.google.com/macros/s/.../exec` URL'sini kopyala.

### 2. GitHub Pages'te Yayınla
1. `index.html` içindeki `BURAYA_APPS_SCRIPT_WEB_APP_URL_YAPISTIR` yerine kopyaladığın Web App URL'sini yapıştır.
2. Bu klasörü GitHub'da yeni bir repoya (örn. `itu-randiman/fikir-havuzu`) yükle.
3. Repo **Settings → Pages → Source: Deploy from a branch (`main` / `/root`)** seç ve kaydet.
4. Çıkan `https://<kullanici>.github.io/fikir-havuzu/` linkini WhatsApp grubunda paylaş — herkesin gönderdiği fikir anında Drive tablosuna akar!
