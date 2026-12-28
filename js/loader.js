/* ============================================================
   Sayfa yukleyici
   - Her menü pages/ altinadaki ayrı HTML dosyasindan okunur
   - İçerik injected edildikten sonra js/app.js calistirilir
   - file:// ile acildiginda tarayici fetch'i engelledigi için
     kullaniciya baslat.bat / HTTP sunucu mesaji gosterilir
   ============================================================ */
(function () {
  'use strict';

  var PAGES = {
    'favoriler': 'pages/favoriler.html',
    'is_takip': 'pages/is-takip.html',
    'arac_kutusu': 'pages/arac-kutusu.html',
    'anasayfa': 'pages/anasayfa.html',
    'sehitlerimiz': 'pages/sehitlerimiz.html',
    'mevzuat': 'pages/mevzuat.html',
    'tarife': 'pages/tarife.html',
    'Gümrük Uygulamaları': 'pages/gumruk-uygulamalari.html',
    'personel': 'pages/personel.html',
    'transit_bilgi': 'pages/transit-bilgi.html',
    'transit': 'pages/transit.html',
    'tasit_yolcu': 'pages/tasit-yolcu.html',
    'ulastirma': 'pages/ulastirma.html',
    'mense_kontrol': 'pages/mense-kontrol.html',
    'referanslar': 'pages/referanslar.html',
    'istatistikler': 'pages/istatistikler.html',
    'tir': 'pages/tir.html'
  };

  function showFileNotice() {
    var box = document.getElementById('fileNotice');
    if (!box) return;
    box.hidden = false;
    box.innerHTML = '<strong>Bu panel ayrı dosyalardan oluşuyor.</strong><br>' +
      'Tarayıcılar, yerel (file://) dosyalarda sayfa yükleme isteğini engeller. ' +
      'Bu klasörde <strong>baslat.bat</strong> dosyasına çift tıklayabilir veya ' +
      'bir HTTP sunucusu başlatıp adresi açabilirsin (GitHub Pages de çalışır).';
  }

  function fail(host, url, err) {
    if (location.protocol === 'file:') {
      host.innerHTML = '<div class="page-loading">Bu sekme yerel dosyadan doğrudan açılmayacak. ' +
        '<strong>baslat.bat</strong> ile açıldığında otomatik yüklenir.</div>';
      return;
    }
    host.innerHTML = '<div class="page-error"><strong>Sayfa yüklenemedi:</strong> ' + url +
      '<br><small>' + (err && err.message ? err.message : '') + '</small><br>' +
      '<small>Dosyanın var olduğundan ve klasör yapısının korunduğundan emin ol.</small></div>';
  }

  function loadApp() {
    var s = document.createElement('script');
    s.src = 'js/app.js?v=5';
    s.defer = false;
    document.body.appendChild(s);
  }

  function load() {
    var names = Object.keys(PAGES);
    var pending = names.length;

    names.forEach(function (id) {
      var host = document.getElementById(id);
      if (!host) { pending--; return; }
      fetch(PAGES[id])
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.text();
        })
        .then(function (html) {
          host.innerHTML = html;
          pending--;
          if (pending === 0) loadApp();
        })
        .catch(function (err) {
          fail(host, PAGES[id], err);
          pending--;
          if (pending === 0) loadApp();
        });
    });

    if (location.protocol === 'file:') {
      // file:// üzerinde fetch çalışmaz; hatayı doğrulamak için bir deneme yap
      fetch('pages/anasayfa.html').catch(function () { showFileNotice(); });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', load);
  else load();
})();
