GUMRUK HIZLI ERISIM PANELI - YENI YAPI
=====================================

KULLANIM
-------
1) Bu klasorde "baslat.bat" dosyasina cift tikla.
   Kucuk bir pencere http://localhost:8000 adresinde HTTP sunucu baslatir,
   tarayici panelni acar.
2) Alternatif: klasoru herhangi bir statik sunucuda (GitHub Pages dahil) calistir.

NEDEN SUNUCU?
------------
Menüler ayrı HTML dosyalarinda (pages/ klasoru). Tarayicilar, dosya dogrudan
cift tiklindiginda (file://) bu dosyalari okumaya engeldir.
"baslat.bat" kucuk bir HTTP sunucu baslatip paneli acar; bu engel kalmaz.
file:// ile açilsa bile panel kırmızı/hayat baglisi bir mesaj gostertir ve
hangi dosyanin yuklenemegorodugunu bilir.

DOSYA YAPISI
------------
index.html             iskelet: baslik, para/currency bar, radyo, sekmeler,
                       modal'lar, floating butonlar
css/style.css         tum stiller (orijinal <style> bolumlerinin hepsi)
js/loader.js          sayfalari pages/ altinda yukler, icerikleri yerleştirir,
                       sonra js/app.js'i baslatir
js/app.js             tum uygulama kodu (radyo, PDF motoru, vardiya, BIST,
                       araç kutusu, iş takibi, favoriler, tema, saat/doviz...)
pages/*.html          her sekmenin icerigi (tek seyre gore ayrı dosya)
manifest.json, icon.svg, sw.js   PWA malzemeleri (sw bukade önbellek kullanmaz)
yedek/orijinal-...    orijinal tek dosya yedegi

YENI MENU EKLEME
----------------
1) pages/ altina bir HTML dosyasi yaz: icerik only, <!doctype>/<html> gerekmez.
2) index.html'de sekme tusuna data-tab degerini ver (ör. "yeni_sekme").
3) index.html'de <section class="tab-content" id="yeni_sekme"> ... </section>
   placeholder'inin oldugundan emin ol (loader icegi o section'a yazar).
4) js/loader.js icindeki PAGES tablosuna bir satir ekle:
      'yeni_sekme': 'pages/yeni-sekme.html',

MEVCUT DURUM / NOTLAR
--------------------
- 13 sekmeler: Ana Sayfa, Şehitlerimiz, Favorilerim, Mevzuat-Tarife,
  Gümrük Uygulamaları, Personel, Transit Bilgi Merkezi, Taşıt-Yolcu,
  Menşe Kontrol, Referans Mesajları, İstatistikler, Araç Kutusu, İş Takip.
- "tarife" ve "tir" eski/erişilemez kalıntı bölümleridir; içerik korunmuştur
  (sayfalar/pages/tarife.html ve pages/tir.html) ama sekmede degildir.
- "transit" (NCTS iş akışı galerileri) de korunmuştur; #kodlar ve #sorgulama
  icerigi Transit Bilgi Merkezi'ne taşınmıştır (uygulama kendi taşınmasını yapar).
- maktu_ceza_karari_tasarim_v5.html ve yolcu rehberi ayrı dosyalardir; bu
  klasörde yoklarsa ilgili modal/iframe yüklenmez (orijinalde de öyleydi).
- Değişikliklerden sonra tarayıcıda "hard reload" (Ctrl+F5) yapın; sw.js
  önbellek kullanmadığı için eski sürüm kalmaz.
