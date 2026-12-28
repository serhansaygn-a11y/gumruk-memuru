# Gümrük Hızlı Erişim Paneli — yükleme paketi

Bu klasör, GitHub'a yüklemek için hazırlanmış temiz sürümüdür. `yedek/` ve kök klasördeki çoğaltma dosyaları yok.

## Çalıştırma
- Yerelde: `baslat.bat` (localhost:8000/8123) veya herhangi bir statik HTTP sunucusu.
- GitHub Pages: klasörün içindeki `index.html` ana giriştir. `paneli-ac.html` tek dosya sürümdür.
- Tarayıcıda `index.html` dosyasını doğrudan çift tıklamak yerine sunucudan açın; `pages/` sayfaları HTTP üzerinden yüklenir.

## Dosya yapısı
- `index.html` — modüler ana uygulama
- `paneli-ac.html` — tek dosya/dağıtım sürümleri
- `pages/` — sekme içerikleri
- `css/style.css`, `js/app.js`, `js/loader.js`
- `manifest.json`, `sw.js`, icon dosyaları — PWA
- `baslat.bat` — yerel sunucu açacı
- Görseller/PDF/EK-1 belgeleri — sayfaların bazı görselleri/ekleri için

## Notlar
- `pages/transit-bilgi.html` içinde Transit Ceza Rehberi bağlantısı kaldırıldı; modal `openTransitCeza()` ile açılır, ESC kapatır.
- E-posta şablonlarının kaynağı/izin durumunu netleştirin; üçüncü tarafsa atıf/izin ekleyin.
- Şehitlerimiz fotoğrafları public repo'da yer alacaksa izin/kanuni durum onayı olsun; aksi halde repo'yu private yapın veya fotoğrafları kaldırın.
- GitHub'da dosya adları büyük/küçük harfe duyarlıdır; Türkçe/boşluklu adları koruyun.
