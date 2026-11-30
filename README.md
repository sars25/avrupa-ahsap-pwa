# Avrupa Ahşap – Cam Kapak Hesaplama PWA

iPhone, Android ve bilgisayar için mobil uyumlu cam kapak fiyat hesaplama ve üretim listesi uygulaması.

## GitHub Pages yayını

1. Depoda **Settings → Pages** sayfasını açın.
2. **Build and deployment → Source**: **Deploy from a branch** seçin.
3. **Branch**: **main**, klasör: **/(root)** olarak seçin ve **Save** düğmesine basın.
4. Yayın tamamlanınca adres: https://sars25.github.io/avrupa-ahsap-pwa/

Uygulamayı iPhone'da Safari üzerinden açıp **Paylaş → Ana Ekrana Ekle** ile kurabilirsiniz. Android'de Chrome'un **Uygulamayı yükle** / **Ana ekrana ekle** seçeneğini kullanın.

## Özellikler

- Profil TL/metre ve cam TL/m² fiyatlarına göre hesaplama
- Sipariş listesi ve cihazda saklama
- Yazdırma, çevrimdışı PDF üretme ve uygun cihazlarda paylaşma
- WhatsApp iletişim bağlantısı
- Service Worker ile çevrimdışı kullanım altyapısı

## Önemli güvenlik ve işlev notları

Bu depo herkese açıktır. Profil ve cam fiyatları JavaScript kaynak kodunda görülebilir. **Yönetici modundaki PIN gerçek bir sunucu yetkilendirmesi değildir.** `?mode=admin` parametresiyle yönetici alanı açılabilir ve fiyat değişiklikleri sadece o cihazda geçerlidir. Müşteriler başka cihazlarda aynı güncellemeyi görmez. Merkezi güvenli fiyat yönetimi için sunucu tabanlı kimlik doğrulama ve veri altyapısı gerekir.

iPhone PDF paylaşma desteği, tarayıcı sürümü ve Web Share API özelliklerine bağlıdır. Gerçek cihazda test edilmelidir. PWA dosyaları henüz otomatik olarak GitHub Pages'de yayınlanmış olmayabilir; **Settings → Pages** ayarı yapılmalıdır.
