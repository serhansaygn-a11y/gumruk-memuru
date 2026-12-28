// ============================================================
//   GuMruk Hizli Erisim Paneli - uygulama kodu
//   Tum inline <script> bloklarina buraya tasindi (orijinal siralamaki korunmustur).
// ============================================================


// ===================== ORIJINAL SCRIPT 1 =====================

      (function() {
        const player = document.getElementById('turkishRadioPlayer');
        const toggle = document.getElementById('radioToggle');
        const STREAM = 'https://radyopanel.balikesir.edu.tr/8002/stream';
        let playing = false;
        if (!player) return;

        function setRadyoUI(on) {
          if (!toggle) return;
          toggle.textContent = on ? '🔊' : '📻';
          toggle.classList.toggle('active', on);
          toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
          toggle.title = on ? 'Radyoyu durdur' : 'Radyoyu aç';
          toggle.setAttribute('aria-label', on ? 'Radyoyu durdur' : 'Radyoyu aç');
        }

        function stopRadyo() {
          clearTimeout(window.__radyoTimer);
          try { player.pause(); player.removeAttribute('src'); player.load(); } catch (e) {}
          playing = false;
          setRadyoUI(false);
        }

        if (toggle) {
          toggle.addEventListener('click', function() {
            if (playing) { stopRadyo(); return; }
            player.volume = 0.65;
            player.src = STREAM;
            const p = player.play();
            if (p) p.catch(function() { stopRadyo(); });
          });
        }

        player.addEventListener('playing', function() {
          playing = true;
          setRadyoUI(true);
        });
        player.addEventListener('pause', function() {
          if (playing) { playing = false; setRadyoUI(false); }
        });
        player.addEventListener('error', function() { stopRadyo(); });
        document.getElementById('superSearch').placeholder = 'Gümrük işlemleri için modern kaynak';
      })();
      

// ===================== ORIJINAL SCRIPT 2 =====================

      // NOT DEFTERİ FONKSİYONLARI
      function toggleNotes() {
          const sidebar = document.getElementById('notesSidebar');
          sidebar.classList.toggle('active');
      }

      const noteInput = document.getElementById('noteInput');
      const saveStatus = document.getElementById('saveStatus');

      // Sayfa yüklendiğinde notları yükle
      window.addEventListener('load', () => {
          const savedNotes = localStorage.getItem('gumrukNotes');
          if (savedNotes) {
              if (noteInput) noteInput.value = savedNotes;
          }
      });

      // Otomatik kaydetme
      if (noteInput) {
          noteInput.addEventListener('input', () => {
              localStorage.setItem('gumrukNotes', noteInput.value);
              if (saveStatus) {
                  saveStatus.innerText = "Kaydedildi...";
                  setTimeout(() => {
                      saveStatus.innerText = "Otomatik kaydediliyor...";
                  }, 2000);
              }
          });
      }
      // NOT DEFTERİ BİTİŞ
    // YARDIMCI FONKSİYON: İSTATİSTİK SEKMESİ İÇİN ALT TAB GEÇİŞİ
    function loadSubTab(tabName) {
      // Sadece #istatistikler içindeki sub-tab-content ve sub-tab-buttonları etkiler
      document.querySelectorAll('#istatistikler .sub-tab-content').forEach(c => c.classList.remove('active'));
      document.querySelectorAll('#istatistikler .sub-tab-button').forEach(b => b.classList.remove('active'));
      
      document.getElementById(tabName).classList.add('active');
      document.querySelector(`#istatistikler button[onclick="loadSubTab('${tabName}')"]`).classList.add('active');
    }

    // ANA TAB GEÇİŞİ
    function loadPage(pageName) {
      document.querySelectorAll('.tabs .tab-button').forEach(b => {
        b.classList.remove('active');
        if (b.dataset.tab === pageName) b.classList.add('active');
      });
      document.querySelectorAll('.main-container > .tab-content').forEach(c => {
        c.classList.remove('active');
        c.style.removeProperty('display');
      });
      var section = document.getElementById(pageName);
      if (!section) return;
      section.classList.add('active');

      if (pageName === 'transit') {
        document.querySelectorAll('#transit .sub-tab-button').forEach(btn => {
          btn.classList.remove('active');
          if (btn.dataset.tab === 'platform') btn.classList.add('active');
        });
        document.querySelectorAll('#transit .sub-tab-content').forEach(c => {
          c.classList.remove('active');
          if (c.id === 'platform') c.classList.add('active');
        });
      }
      // İSTATİSTİKLER sekmesi açıldığında ilk alt menüyü aktifleştir
      if (pageName === 'istatistikler') {
          loadSubTab('uluslararasi_ticaret');
      }
    }
    document.querySelectorAll('.tabs .tab-button').forEach(btn => {
      if (!btn.dataset.tab) return;
      btn.addEventListener('click', () => loadPage(btn.dataset.tab));
    });

    // TRANSİT ALT TAB GEÇİŞİ
    document.querySelectorAll('#transit .sub-tab-button').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#transit .sub-tab-button').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('#transit .sub-tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
      });
    });

    // PERSONEL ALT MENÜ GEÇİŞİ
    document.querySelectorAll('#personel [data-personel-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#personel [data-personel-tab]').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('#personel .personel-pane').forEach(pane => pane.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.personelTab).classList.add('active');
      });
    });

    // TRANSİT BİLGİ MERKEZİ
    function moveTransitModulesToCenter() {
      const statusSource = document.querySelector('#transit #kodlar');
      const statusTarget = document.getElementById('nctsStatusSection');
      if (statusSource && statusTarget) {
        while (statusSource.firstChild) statusTarget.appendChild(statusSource.firstChild);
        statusSource.remove();
        document.querySelector('#transit .sub-tab-button[data-tab="kodlar"]')?.remove();
      }

      const querySource = document.querySelector('#transit #sorgulama');
      const queryTarget = document.getElementById('transit-sorgulama-merkezi');
      if (querySource && queryTarget) {
        while (querySource.firstChild) queryTarget.appendChild(querySource.firstChild);
        querySource.remove();
        document.querySelector('#transit .sub-tab-button[data-tab="sorgulama"]')?.remove();
      }

      const transportSource = document.getElementById('ulastirma');
      const center = document.getElementById('transit_bilgi');
      if (transportSource && center) {
        transportSource.classList.remove('tab-content', 'active');
        transportSource.classList.add('transit-center-pane');
        center.appendChild(transportSource);
      }
    }
    moveTransitModulesToCenter();

    const transitPdfUrl = 'https://raw.githubusercontent.com/serhansaygn-a11y/gumruk-memuru/main/Transit%20Rejimi.pdf';
    let transitPdfDocument = null;
    let transitPdfPageNumber = 1;
    let transitPdfZoom = 1;
    let transitPdfRenderTask = null;
    let transitPdfLoading = null;

    async function loadTransitPresentation() {
      if (transitPdfDocument) return transitPdfDocument;
      if (transitPdfLoading) return transitPdfLoading;
      const status = document.getElementById('transitPdfStatus');
      if (!window.pdfjsLib) {
        status.textContent = 'PDF görüntüleme bileşeni yüklenemedi. “PDF’yi Aç” düğmesini kullanabilirsiniz.';
        return null;
      }
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
      status.textContent = 'Transit Rejimi sunumu yükleniyor…';
      transitPdfLoading = pdfjsLib.getDocument({ url: transitPdfUrl }).promise
        .then(pdf => {
          transitPdfDocument = pdf;
          document.getElementById('transitPdfTotal').textContent = pdf.numPages;
          document.getElementById('transitPdfPage').max = pdf.numPages;
          return pdf;
        })
        .catch(error => {
          console.error('Transit sunumu yüklenemedi:', error);
          status.textContent = 'Sunum panel içinde yüklenemedi. İnternet bağlantısını kontrol edin veya “PDF’yi Aç” düğmesini kullanın.';
          transitPdfLoading = null;
          return null;
        });
      return transitPdfLoading;
    }

    async function renderTransitPdfPage(pageNumber = transitPdfPageNumber) {
      const pdf = await loadTransitPresentation();
      if (!pdf) return;
      transitPdfPageNumber = Math.max(1, Math.min(Number(pageNumber) || 1, pdf.numPages));
      const status = document.getElementById('transitPdfStatus');
      status.textContent = `Sayfa ${transitPdfPageNumber} hazırlanıyor…`;
      const page = await pdf.getPage(transitPdfPageNumber);
      const stage = document.getElementById('transitPdfStage');
      const canvas = document.getElementById('transitPdfCanvas');
      const baseViewport = page.getViewport({ scale: 1 });
      const fitScale = Math.max(.35, (stage.clientWidth - 42) / baseViewport.width);
      const viewport = page.getViewport({ scale: fitScale * transitPdfZoom });
      if (transitPdfRenderTask) transitPdfRenderTask.cancel();
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      try {
        transitPdfRenderTask = page.render({ canvasContext: canvas.getContext('2d'), viewport });
        await transitPdfRenderTask.promise;
        status.textContent = `Transit Rejimi • ${transitPdfPageNumber}. sayfa`;
      } catch (error) {
        if (error?.name !== 'RenderingCancelledException') throw error;
      } finally {
        transitPdfRenderTask = null;
      }
      document.getElementById('transitPdfPage').value = transitPdfPageNumber;
      document.getElementById('transitPdfZoomLabel').textContent = `${Math.round(transitPdfZoom * 100)}%`;
      document.getElementById('transitPdfPrev').disabled = transitPdfPageNumber <= 1;
      document.getElementById('transitPdfNext').disabled = transitPdfPageNumber >= pdf.numPages;
    }

    document.querySelectorAll('#transit_bilgi [data-transit-center]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#transit_bilgi [data-transit-center]').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('#transit_bilgi .transit-center-pane').forEach(pane => pane.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.transitCenter).classList.add('active');
        if (btn.dataset.transitCenter === 'transit-sunum') renderTransitPdfPage();
        if (btn.dataset.transitCenter === 'ulastirma') openTab('sorgulamalar');
      });
    });
    document.querySelector('.tabs [data-tab="transit_bilgi"]')?.addEventListener('click', () => renderTransitPdfPage());
    document.getElementById('transitPdfPrev')?.addEventListener('click', () => renderTransitPdfPage(transitPdfPageNumber - 1));
    document.getElementById('transitPdfNext')?.addEventListener('click', () => renderTransitPdfPage(transitPdfPageNumber + 1));
    document.getElementById('transitPdfPage')?.addEventListener('change', e => renderTransitPdfPage(e.target.value));
    document.getElementById('transitPdfToc')?.addEventListener('change', e => renderTransitPdfPage(e.target.value));
    document.getElementById('transitPdfZoomOut')?.addEventListener('click', () => {
      transitPdfZoom = Math.max(.5, transitPdfZoom - .15);
      renderTransitPdfPage();
    });
    document.getElementById('transitPdfZoomIn')?.addEventListener('click', () => {
      transitPdfZoom = Math.min(2.5, transitPdfZoom + .15);
      renderTransitPdfPage();
    });
    document.getElementById('transitPdfFullscreen')?.addEventListener('click', () => {
      const shell = document.getElementById('transitViewerShell');
      if (!document.fullscreenElement) shell.requestFullscreen?.();
      else document.exitFullscreen?.();
    });
    document.addEventListener('fullscreenchange', () => {
      if (transitPdfDocument && document.getElementById('transit-sunum').classList.contains('active')) {
        setTimeout(() => renderTransitPdfPage(), 80);
      }
    });

    const transitGuideData = {
      'transit-rejimi': {
        title: 'Transit Rejimi',
        items: [
          ['Transit rejimi nedir?', 'Serbest dolaşıma girmemiş eşyanın veya ihracat işlemleri tamamlanmış eşyanın, ithalat vergileri ve ticaret politikası önlemleri uygulanmadan gümrük gözetimi altında bir noktadan diğerine taşınmasını sağlayan şartlı muafiyet düzenlemesidir.'],
          ['Transit beyanında hangi belgeler kullanılabilir?', 'Transit Refakat Belgesi, TIR Karnesi, ATA Karnesi, Form 302, belirli demiryolu/denizyolu/havayolu belgeleri, sözlü beyan formu ve uygun taşımada İhracat Refakat Belgesi kullanılabilir.'],
          ['TR, T1 ve T2 neyi ifade eder?', '<strong>TR</strong>, Türkiye Gümrük Bölgesi içinde başlayıp biten ulusal transit rejimidir. <strong>T1</strong> ortak transit kapsamında topluluk dışı eşyayı, <strong>T2</strong> ise topluluk eşyasını ifade eder.'],
          ['Transit işlemindeki temel idareler hangileridir?', 'Hareket gümrük idaresi işlemi başlatır; varsa transit gümrük idaresi sınır geçişini kaydeder; varış gümrük idaresi taşımanın sonucunu ve kontrolünü tamamlar.'],
          ['Transit süresi ve ayniyat önlemleri nelerdir?', 'Güzergâh ve mevsim koşullarına göre transit süresi belirlenir. Mühür, zorunlu güzergâh, ATS cihazı ve gerektiğinde memur refakati ayniyatın korunmasında kullanılabilir.']
        ]
      },
      ncts: {
        title: 'NCTS',
        items: [
          ['NCTS nedir?', 'Yeni Bilgisayarlı Transit Sistemi; transit beyanı, teminat, hareket, sınır geçişi, varış, araştırma ve tahsilat mesajlarını elektronik ortamda yöneten sistemdir.'],
          ['Hareket idaresinde temel iş akışı nasıldır?', 'Beyan DEC_DAT ile gönderilir; kabul ve MRN tahsisinden sonra teminat kontrol edilir, gerekli kontroller ve ayniyat önlemleri uygulanır, eşya REL_TRA statüsüyle serbest bırakılır.'],
          ['Varış idaresinde temel iş akışı nasıldır?', 'Varış bildirimi yapılır, boşaltma/kontrol sonuçları girilir. Uyumlu sonuçta işlem sonlandırılır; uyuşmazlık veya varışın gerçekleşmemesi halinde araştırma ve gerektiğinde tahsilat süreci başlar.'],
          ['Araştırmada kullanılan temel cevaplar nelerdir?', 'ENQ_POZ teyit/olumlu bilgi, ENQ_DUP mükerrer kayıt, ENQ_NEG ise varışta bilinmeyen sevkiyat veya varışta tahsilat talebi gibi durumlarda kullanılır. Somut olaya göre sistem mesajı ve belge akışı birlikte değerlendirilmelidir.'],
          ['TC20, TC21, TC24, TC25 ve TC30 ne için kullanılır?', 'TC20 eşyanın akıbetinin araştırılması; TC21 alternatif kanıtın doğrulanması; TC24 tahsilat sorumluluğu hakkında ülkeler arası bilgi alışverişi; TC25 sorumlu ülke üzerinde kesin mutabakat; TC30 kefil tüzel kişi bilgilerinin talebi içindir.'],
          ['NCTS sorgusunda hangi statülere odaklanılmalı?', 'Hareket idaresinde DEP_REJ, INV_DEC, DES_CON_NEG, ENQ_REC, ENQ_NEG, REQ_MOV ve REC_REQ; varış idaresinde AAR_SND, ARR_ADV, DES_CON_NEG, ENQ_REQ, REC_REQ ve REC_ACC_POZ statüleri özellikle takip edilmelidir.']
        ]
      },
      tir: {
        title: 'TIR',
        items: [
          ['TIR sistemi nedir?', '1975 TIR Sözleşmesine dayanan, eşyanın uluslararası karayolu taşımalarında tek karne ve uluslararası teminat zinciriyle gümrük denetimi altında taşınmasını sağlayan sistemdir.'],
          ['TIR Karnesinin temel özellikleri nelerdir?', 'Gümrük beyannamesi ve uluslararası teminat kanıtı niteliğindedir. Tek yolculuk için geçerlidir; geçerlilik süresi uzatılamaz ve her işlem gören gümrük idaresi için gerekli yaprak çifti kullanılır.'],
          ['Taşıt Onay Belgesi ne kadar geçerlidir?', 'Yetkili gümrük idarelerince elektronik ortamda düzenlenir ve normal olarak üç yıl geçerlidir. Yenileme, süre sonu ve istisnalar bakımından güncel TIR düzenlemeleri kontrol edilmelidir.'],
          ['TIR’da eksiklik veya fazlalık nasıl kaydedilir?', 'Volet-2 ve dipkoçanına tespit yazılır, şartlı ibra şerhi düşülür ve TIR/Transit Takip Programına işlenir. Kanıt süresi ve sonucuna göre ibra, vergi takibatı ve ceza işlemleri yürütülür.'],
          ['TIR kefalet zinciri kimlerden oluşur?', 'Karne hamili, kefil kuruluş olarak TOBB, yerel sigorta şirketi, IRU nezdindeki sigorta şirketi ve IRU uluslararası kefalet zincirinin temel taraflarıdır.']
        ]
      },
      irb: {
        title: 'İhracat Refakat Belgesi (İRB)',
        items: [
          ['İRB hangi amaçla düzenlenir?', 'İhracat işlemleri tamamlanmış eşyanın Türkiye Gümrük Bölgesi içinde çıkış gümrüğüne kadar ulusal transit kapsamında karayoluyla taşınmasını kolaylaştırmak için, yükümlünün tercihine bağlı olarak TRB yerine düzenlenebilir.'],
          ['İRB taşımalarında hangi idareler ve teminat vardır?', 'Yalnız hareket ve varış/çıkış gümrük idareleri bulunur. Sadece ihraç eşyası taşındığından İRB’de teminat kullanımı yoktur.'],
          ['Bir araç için kaç İRB düzenlenir?', 'Bir veya birden fazla gümrükten aynı araçla taşınan tüm ihracat beyannamelerini kapsayacak şekilde tek İRB düzenlenir. Parçalı taşımada her araç için ayrı İRB gerekir.'],
          ['İRB ile TRB aynı araçta birlikte kullanılabilir mi?', 'Araçta serbest dolaşımda olmayan transit eşyası varsa İRB düzenlenmez. Önceden TRB bulunan araca İRB, önceden İRB bulunan araca da NCTS üzerinden TRB düzenlenemez.'],
          ['İRB hangi sınır idarelerine sevk edilemez?', 'Sunumdaki 2018/19 sayılı Genelge bilgisine göre Yunanistan ve Bulgaristan’a açılan Kapıkule, İpsala, Pazarkule, Uzunköprü, Dereköy ve Hamzabeyli gümrük müdürlüklerine İRB sevki yapılamaz. Güncel talimat ayrıca kontrol edilmelidir.']
        ]
      }
    };

    // Temel mevzuat özeti: Transit Rejimi Seri No: 4 ve TIR İşlemleri Seri No: 1.
    // Kartlar operasyonel hızlı başvuru içindir; tereddütte güncel mevzuat metni esas alınır.
    transitGuideData['transit-rejimi'].items.push(
      ['Tek transit beyanı hangi taşımayı kapsar?', 'Her transit beyanı, yalnız bir hareket gümrük idaresinden bir varış gümrük idaresine yapılan ve tek taşıma aracına yüklenen eşyayı kapsar. Farklı hareket veya varış idareleri ile sevkiyatın birden fazla araca bölünmesi halinde ayrı beyan verilir.'],
      ['Transit beyanına hangi belgeler eklenir?', 'Kabul için LRN bilgisini içeren Transit Refakat Belgesi çıktısı, fatura, taşıma belgesi ve eşyanın mevzuatına göre gereken diğer belgeler sunulur. Transitinde teminat aranmayan eşyada fatura zorunlu değildir.'],
      ['Beyan ne zaman reddedilir?', 'DEC_DAT (IE015) ile LRN alan beyan için 30 gün içinde hareket gümrük idaresine başvurulmazsa beyan DEP_REJ (IE016) ile reddedilir. Gerekli bilgi, belge veya eşyanın sunulmaması da ret sebebidir.'],
      ['Beyan düzeltilebilir veya iptal edilebilir mi?', 'Ön beyan türü D olan beyanda PRE_NOT (IE170) öncesi düzeltme yapılabilir ve sonuç DEC_AMD (IE013) ile bildirilir. Kabul edilmiş beyan, eşya serbest bırakılmamışsa DEC_INV (IE014) talebi üzerine iptal edilebilir; sonuç INV_DEC (IE009) ile bildirilir.'],
      ['Teminat kontrolünde ne yapılır?', 'Hareket idaresi teminatın varlığını, geçerliliğini ve tutar yeterliliğini kontrol eder. Uygun teminat GUA_USE (IE203) ile onaylanır; geçersiz veya yetersiz teminat bilgisi yalnız bir kez güncellenebilir.'],
      ['Ulusal transit süresi nasıl belirlenir?', 'Mevsim ve yol şartlarına göre en uzun mesafe için Nisan–Eylül döneminde azami 120 saat, Ekim–Mart döneminde azami 168 saat verilir. ATS veya risk bulunması halinde mümkün olan en kısa süre belirlenir.'],
      ['Zorunlu güzergâhtan ayrılınırsa ne yapılır?', 'Mücbir sebeple güzergâhtan çıkılmışsa neden ve gerekli bilgiler TRB’nin 56 numaralı kutusuna kaydedilir. Varış idaresi sunulan bilgi ve belgeleri değerlendirir; haklı neden yoksa mevzuata göre işlem yapılır.'],
      ['Mühürden vazgeçilebilir mi?', 'Eşya tanımı; miktar, cins ve ayırt edici özellikleriyle ayniyet tespitine yeterliyse mühür kullanılmayabilir. Bu durumda mühür alanına VAZGEÇME – 99201 kaydedilir.'],
      ['Taşıma sırasında olay çıkarsa ne yapılır?', 'Kaza, araç arızası, aktarma ihtiyacı, mühür hasarı, güzergâh sapması veya acil boşaltmada taşıyıcı derhal en yakın gümrüğü bilgilendirir ve eşya ile MRN’yi sunar. Olay kaydı INC_NOT (IE180) ile hareket idaresine iletilir.'],
      ['Sadece çekici değişirse olay kaydı gerekir mi?', 'Eşyanın bulunduğu römork veya konteyner değişmeden yalnız çekici değişiyorsa olay kaydı aranmaz; yeni çekicinin kimlik ve plaka bilgileri taşıyıcı tarafından sisteme kaydedilir.'],
      ['Süre aşımı nasıl değerlendirilir?', 'Süre aşımı; polis, jandarma, gümrük veya sağlık kuruluşu belgesi ile kanıtlanan kaza, arıza, hastalık ya da doğal afet ve benzeri mücbir sebeplerle açıklanabilir. Belge ve olayın süreyle ilişkisi idarece değerlendirilir.'],
      ['Transit nasıl alternatif kanıtla sonlandırılır?', 'Varış kaydı bulunmadığında, eşyanın varış idaresine veya başka bir gümrükçe kabul edilmiş rejime sunulduğunu gösteren onaylı belge alternatif kanıt olabilir. Belgenin gerçekliği ilgili idareden doğrulanır.']
    );

    transitGuideData.ncts.items.push(
      ['Faz 5 beyan ve kabul mesajları hangileridir?', 'Beyan DEC_DAT (IE015) ile sunulur. Uygun olmayan beyan DEP_REJ (IE016) ile reddedilir; kabul edilen beyanda MRN oluşturulur ve MRN_ALL (IE028) ile rejim hak sahibine bildirilir.'],
      ['Hareketten varışa hangi kayıtlar gönderilir?', 'Serbest bırakma işlemi tamamlandığında varış idaresine AAR_SND (IE001), varsa transit idaresine ATR_SND (IE050) gönderilir. Taşıma sırasındaki olaylar INC_NOT (IE180) ile kaydedilir.'],
      ['Araştırma ve tahsilat ne zaman gündeme gelir?', 'Varış veya kontrol sonucu süresinde alınamazsa araştırma başlatılır. Alternatif kanıtlar ve ilgili idare cevapları değerlendirilir; eşyanın usulüne uygun sunulduğu kanıtlanamazsa gümrük borcu ve sorumlular belirlenerek tahsilat sürecine geçilir.']
    );

    // Taşıt Onay Belgesinin normal geçerlilik süresi mevzuata göre iki yıldır.
    transitGuideData.tir.items[2][1] = 'Yetkili gümrük idarelerince ETOBS üzerinden düzenlenen Taşıt Onay Belgesi normal olarak iki yıl geçerlidir. Taşıtta esaslı değişiklik yapılması, onayın yenilenmesi veya belgenin geçerliliği konusunda güncel kayıt kontrol edilmelidir.';
    transitGuideData.tir.items.push(
      ['TIR Karnesinde düzeltme nasıl yapılır?', 'Karne üzerinde silinti ve kazıntı yapılamaz. Yanlış bilgi üzeri okunabilir kalacak şekilde çizilerek doğrusu yazılır; değişiklik karne hamili tarafından paraflanır ve gümrük idaresince tasdik edilir.'],
      ['TIR taşımasında süre nasıl belirlenir?', 'Ulusal transit sürelerine paralel olarak Nisan–Eylül döneminde azami 120 saat, Ekim–Mart döneminde azami 168 saat esas alınır. Risk veya ATS uygulanması halinde mümkün olan en kısa süre verilir.'],
      ['TIR taşımalarında eşya muayene edilir mi?', 'TIR Sözleşmesi kapsamında eşya kural olarak yol boyu gümrük idarelerinde muayene edilmez. İhbar, kuvvetli şüphe veya risk bulunması halinde mühür ve eşya kontrolü yapılabilir.'],
      ['Volet-1 ve Volet-2 ne işe yarar?', 'Volet-1 giriş veya hareket işleminde açılan yapraktır. Volet-2 varış veya çıkış işlemini ve taşımanın ilgili bölümünün sonlandırılmasını gösterir; dipkoçanlara yapılan işlem ve mühür bilgileri yazılır.'],
      ['TIR taşımasında eksiklik veya fazlalık çıkarsa ne olur?', 'Tespit Volet-2 ve dipkoçana yazılır, sistem kaydına işlenir ve gerektiğinde şartlı ibra uygulanır. Açıklayıcı belgelerin sonucuna göre ibra, vergi takibatı ve ceza işlemleri yürütülür.'],
      ['Süresinde teslim edilemeyen eşya için ne yapılır?', 'Beklenmeyen hal veya mücbir sebeple eşya süresinde yurtdışı edilemiyor ya da varış idaresine teslim edilemiyorsa en yakın gümrük derhal haberdar edilir. Olay belgeleri değerlendirilir ve TIR Karnesinin onaylı rapor sayfası doldurulur.'],
      ['Kaza veya yük kaymasında işlem nedir?', 'Emniyet tedbirleri alınır ve en yakın gümrüğe haber verilir. Eşya düzeltilir veya uygun başka taşıta aktarılır; muayene, yeni mühür, tutanak ve TIR Karnesi onaylı rapor işlemleri tamamlanır.'],
      ['Eşya başka bir taşıta aktarılabilir mi?', 'Aktarma kural olarak gümrük gözetiminde yapılır. Yeni taşıtın onay belgesi varsa eşya muayene edilip mühürlenerek TIR taşıması sürer; onay belgesi yoksa TIR işlemi sonlandırılır ve eşya transit beyannamesiyle sevk edilir.'],
      ['Varış veya çıkış gümrüğü değiştirilebilir mi?', 'Mücbir sebep, olağanüstü hal veya haklı neden varsa belgeler değerlendirilerek farklı gümrük idaresinde işlem yapılabilir. Mevzuattaki şartlar sağlandığında değişiklik güzergâh ihlali sayılmaz ve sırf bu nedenle usulsüzlük cezası uygulanmaz.'],
      ['Ağır veya havaleli eşya TIR ile nasıl taşınır?', 'Karne üzerinde HEAVY OR BULKY GOODS veya MARCHANDISES PONDÉREUSES OU VOLUMINEUSES ibaresi bulunmalı ve ilgili yetkili kurumdan özel yük taşıma belgesi alınmalıdır.'],
      ['TIR plakası ve tartım şartı nedir?', 'TIR taşıtının ön ve arkasında mavi zemin üzerine beyaz TIR plakası bulunur. Türkiye’ye giren veya çıkan taşıtlar dolu ya da boş olmalarına bakılmaksızın tartılır; ölçü ve ağırlık sınırları ayrıca kontrol edilir.'],
      ['TIR taşımalarında fatura ne zaman zorunludur?', 'Karne kutu 10’daki eşya tanımı tam tespiti sağlıyorsa fatura eklenmesi zorunlu değildir. “Fatura muhteviyatı” gibi yetersiz tanımlarda fatura eklenmelidir; geçici belgeyle işlemde asıl fatura 15 gün içinde sunulur.'],
      ['Tütün ve alkol TIR Karnesiyle taşınabilir mi?', 'Tebliğ ekinde sayılan içki, sigara ve türevleri normal TIR Karnesiyle taşınamaz. Uluslararası kefalet kabul edilmediği sürece Tütün–Alkol TIR Karnesiyle de taşıma yapılamaz; ham tütün, bira ve şarap için özel hüküm ayrıca dikkate alınır.'],
      ['Memur refakati ne zaman uygulanabilir?', 'Vergiler azami TIR teminatını aşmıyorsa refakat verilmez. Aşıyorsa ve risk varsa öncelikle ATS kullanılır; ATS bulunan durumda refakat verilmez. ATS yoksa gerekçeli komisyon kararıyla refakat uygulanabilir.']
    );

    let activeTransitGuide = 'transit-rejimi';
    function renderTransitGuide() {
      const query = (document.getElementById('transitGuideSearch')?.value || '').toLocaleLowerCase('tr-TR').trim();
      const group = transitGuideData[activeTransitGuide];
      const statusSection = document.getElementById('nctsStatusSection');
      if (statusSection) statusSection.hidden = activeTransitGuide !== 'ncts';
      document.getElementById('transitGuideHeading').textContent = group.title;
      const matches = group.items.filter(([question, answer]) =>
        !query || `${question} ${answer}`.replace(/<[^>]+>/g, ' ').toLocaleLowerCase('tr-TR').includes(query)
      );
      document.getElementById('transitGuideContent').innerHTML = matches.length
        ? matches.map(([question, answer]) => `<details class="transit-guide-card"><summary>${question}</summary><div class="transit-guide-answer">${answer}</div></details>`).join('')
        : '<div class="guide-note">Bu başlıkta aramanızla eşleşen bilgi bulunamadı.</div>';
    }
    document.querySelectorAll('#transit-akilli-rehber [data-transit-guide]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTransitGuide = btn.dataset.transitGuide;
        document.querySelectorAll('#transit-akilli-rehber [data-transit-guide]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTransitGuide();
      });
    });
    document.getElementById('transitGuideSearch')?.addEventListener('input', renderTransitGuide);
    renderTransitGuide();

    // TAŞIT-YOLCU ALT MENÜ VE REHBER FİLTRELERİ
    document.querySelectorAll('#tasit_yolcu [data-tasit-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#tasit_yolcu [data-tasit-tab]').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('#tasit_yolcu .tasit-pane').forEach(pane => pane.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tasitTab).classList.add('active');
      });
    });
    const tasitMuafiyetFrame = document.getElementById('tasitMuafiyetFrame');
    const syncTasitMuafiyetTheme = () => tasitMuafiyetFrame?.contentWindow?.postMessage({type:'gumruk-panel-theme', theme:document.body.dataset.theme || 'dark'}, '*');
    tasitMuafiyetFrame?.addEventListener('load', syncTasitMuafiyetTheme);
    new MutationObserver(syncTasitMuafiyetTheme).observe(document.body, {attributes:true, attributeFilter:['data-theme']});

    const guideSearch = document.getElementById('guideSearch');
    let activeGuideFilter = 'all';
    function filterGuide() {
      const query = (guideSearch?.value || '').toLocaleLowerCase('tr-TR').trim();
      document.querySelectorAll('#guideList .guide-item').forEach(item => {
        const categories = (item.dataset.category || '').split(' ');
        const categoryMatch = activeGuideFilter === 'all' || categories.includes(activeGuideFilter);
        const textMatch = !query || item.textContent.toLocaleLowerCase('tr-TR').includes(query);
        item.style.display = categoryMatch && textMatch ? '' : 'none';
      });
    }
    guideSearch?.addEventListener('input', filterGuide);
    document.querySelectorAll('#tasit-rehber [data-guide-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGuideFilter = btn.dataset.guideFilter;
        document.querySelectorAll('#tasit-rehber [data-guide-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterGuide();
      });
    });

    // STATÜ ARAMA (Transit)
    document.getElementById('searchInput').addEventListener('keyup', function() {
      const query = this.value.toLowerCase();
      document.querySelectorAll('#transitList li').forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? 'flex' : 'none';
      });
    });

    // TAŞIT YOLCU ARAMA
    document.getElementById('tasitSearch').addEventListener('keyup', function() {
      const query = this.value.toLowerCase();
      document.querySelectorAll('#tasit_yolcu .link-card-vertical').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'flex' : 'none';
      });
    });

    // ULAŞTIRMA - Sorgulamalar Arama
    document.getElementById('sorguSearch').addEventListener('keyup', function() {
      const query = this.value.toLowerCase();
      document.querySelectorAll('#sorgulamalar .link-card-vertical').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'flex' : 'none';
      });
    });

    // ULAŞTIRMA - Cezalar Arama
    document.getElementById('cezaSearch').addEventListener('keyup', function() {
      const query = this.value.toLowerCase();
      document.querySelectorAll('#cezaTable tbody tr').forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(query) ? '' : 'none';
      });
    });

    // ULAŞTIRMA TAB GEÇİŞİ
    function openTab(tabName) {
      document.querySelectorAll('#ulastirma .tab-content').forEach(tab => tab.classList.remove('active'));
      document.querySelectorAll('#ulastirma .tab-btn').forEach(btn => btn.classList.remove('active'));
      document.getElementById(tabName).classList.add('active');
      document.querySelector(`#ulastirma button[onclick="openTab('${tabName}')"]`).classList.add('active');
    }
    
    // MENŞE KONTROL ARAMA FONKSİYONU
    function performSearch() {
      const query = document.getElementById('menseSearchInput').value.toLowerCase();
      const items = document.querySelectorAll('#mense_kontrol .link-card');
      items.forEach(item => {
        // Hem başlık (h3) hem de açıklama (p) içeriğini al
        const text = item.querySelector('div').textContent.toLowerCase(); 
        item.style.display = text.includes(query) ? 'flex' : 'none';
      });
    }

    // MODAL KAPATMA
    function closeModal() {
      document.getElementById('imageModal').style.display = 'none';
      // İçeriği temizle
      document.getElementById('modalInnerContent').innerHTML = '';
    }

    // MODAL - SADECE GÖRSEL GÖSTERME (Transit şemaları gibi yerler için)
    function showModal(src) {
      const modal = document.getElementById('imageModal');
      const innerContent = document.getElementById('modalInnerContent');

      // Metin içeriğini temizle ve sadece resmi göster
      innerContent.innerHTML = `
        <img src="${src}" alt="Büyütülmüş Görsel" style="max-width: 100%; height: auto; display: block; margin: 0 auto;">
      `;
      modal.style.display = 'block';
    }

    // GÜMRÜK BAYRAĞI DETAY MODALI
    function showFlagDetail(event) {
      event.preventDefault(); // Sayfanın üste kaymasını engeller.
      
      const innerContent = document.getElementById('modalInnerContent');
      const modal = document.getElementById('imageModal');

      // İçeriği temizle
      innerContent.innerHTML = ''; 

      const title = "Gümrük İdaresi Bayrağı: Sınır Güvenliğinin ve Ekonomik Bağımsızlığın Resmi \"Devlet Bayrağı\"";
      const content = `
        <h3 style="color: var(--accent); margin-bottom: 18px; text-align: center;">${title}</h3>

        <p style="text-align: left; margin-bottom: 16px;">
          <strong>Gümrük İdaresi Bayrağı</strong>, sıradan bir kurum sembolü, logo veya flama değildir. Türkiye Cumhuriyeti’nin sınır güvenliğini ve ekonomik bağımsızlığını gümrük idarelerinin bulunduğu her noktada temsil eden resmi bir <strong>"Devlet Bayrağı"</strong>dır.
        </p>
        <p style="text-align: left; margin-bottom: 16px;">
          Cumhuriyetimizin kurucusu Gazi Mustafa Kemal Atatürk’ün vizyonuyla şekillenen bu özel bayrak, 1937 yılından bu yana gümrük teşkilatının onurunu ve devlet otoritesini simgelemektedir.
        </p>

        <h4 style="color: var(--text); margin: 22px 0 8px;">Atatürk’ün İmzasıyla Gelen Tarihi Miras ve Hukuki Dayanak</h4>
        <p style="text-align: left; margin-bottom: 16px;">
          Gümrük İdaresi Bayrağı, Cumhurbaşkanı Gazi Mustafa Kemal Atatürk ve Başbakan İsmet İnönü’nün imzalarını taşıyan <strong>28 Temmuz 1937 tarihli ve 2/7175 sayılı Bakanlar Kurulu Kararnamesi</strong> ile resmiyet kazanmıştır. 14 Eylül 1937 tarihli ve 3708 sayılı Resmî Gazete’de yayımlanan Türk Bayrağı Nizamnamesi’nin 36. maddesine eklenen <strong>(2) numaralı Levha</strong> ile bayrağın ölçüleri ve kullanım standartları belirlenmiştir.
        </p>

        <h4 style="color: var(--text); margin: 22px 0 8px;">Mevzuattaki İstisnai ve Özel Statüsü</h4>
        <p style="text-align: left; margin-bottom: 10px;">
          Gümrük İdaresi Bayrağı’nın hukuki statüsü, Türk Bayrağı Tüzüğü ve Gümrük Kanunu hükümleriyle korunmaktadır:
        </p>
        <ul style="text-align: left; padding-left: 22px; margin-bottom: 16px;">
          <li style="margin-bottom: 10px;"><strong>Özel Devlet Bayrağı statüsü:</strong> Türk Bayrağı Tüzüğü’nün 36. maddesi, gümrük bayrağını genel tescil hükümlerinden ayrı ve özel bir statüde düzenlemiştir. 1615 sayılı eski Gümrük Kanunu’na yapılan atıf, 4458 sayılı Gümrük Kanunu’nun <strong>Geçici 3. maddesi</strong> uyarınca hukuki geçerliliğini korumaktadır.</li>
          <li><strong>Kesintisiz dalgalanma esası:</strong> Türk Bayrağı Tüzüğü’nün 9. maddesinin (E) bendi ve 4458 sayılı Gümrük Kanunu’nun 224. maddesi uyarınca, 24 saat esasına göre hizmet veren gümrük kapıları ile gümrük muhafaza karakollarında bayrak <strong>gece gündüz sürekli olarak</strong> çekili kalır. Diğer gümrük hizmet binalarında ise çalışma saatleri boyunca göndere çekilir.</li>
        </ul>

        <h4 style="color: var(--text); margin: 22px 0 8px;">Gümrük İdaresi Bayrağı ve Eşlikçisi Gümrük Kontrolü Bayrağı</h4>
        <p style="text-align: left; margin-bottom: 10px;">
          1937 tarihli (2) numaralı Levhada tanımlanan iki bayrak, günümüzde gümrük idareleri ve gümrük muhafaza birimlerinin görev ve temsil alanlarında kullanılmaktadır:
        </p>
        <ol style="text-align: left; padding-left: 22px; margin-bottom: 16px;">
          <li style="margin-bottom: 10px;"><strong>Gümrük İdaresi Bayrağı (Gümrük Dairesi Bayrağı):</strong> Şekil ve ölçüleri Türk Bayrağı ile aynıdır. Ay ve yıldızın çevresini, bayrak genişliğinin 1/25’i oranında yeşil renkli dikdörtgen bir şerit çevreler.</li>
          <li><strong>Gümrük Kontrolü (Gümrük Muhafaza) Bayrağı:</strong> Teşkilatın sahadaki denetim, muhafaza ve kontrol yetkisini simgeler. Yeşil zemin üzerine, levhada belirtilen özel oranlarda kırmızı ve beyaz dikdörtgenlerden oluşur.</li>
        </ol>

        <p style="text-align: left; margin-bottom: 16px;">
          Özetle, 1937’den günümüze uzanan bu bayraklar; gümrük kapılarında ve sınır noktalarında devletin egemenliğini, sınır güvenliğini ve Cumhuriyetimizin ekonomik bağımsızlığını temsil eden tarihî birer emanettir.
        </p>

        <img src="https://raw.githubusercontent.com/serhansaygn-a11y/gumruk-memuru/refs/heads/main/G%C3%BCmr%C3%BCk%20Bayra%C4%9F%C4%B1%202%20%20numaral%C4%B1%20levha.jpg"
            alt="Gümrük bayraklarının yer aldığı mevzuat levhası"
            style="max-width: 100%; height: auto; border-radius: 8px; cursor: pointer;"
            onclick="showModal('https://raw.githubusercontent.com/serhansaygn-a11y/gumruk-memuru/refs/heads/main/G%C3%BCmr%C3%BCk%20Bayra%C4%9F%C4%B1%202%20%20numaral%C4%B1%20levha.jpg')">
        <p style="font-size: 0.8em; color: var(--muted); margin-top: 10px;">
          Görseli büyütmek için üzerine tıklayın.
        </p>
      `;
      // İçeriği innerHTML ile tek seferde yerleştiriyoruz.
      innerContent.innerHTML = content;
      
      // Ana modal pencereyi göster
      modal.style.display = 'block';
    }

    // GÜMRÜK MEMURLARI DETAY MODALI (YENİ)
    function showMemurDetail(event) {
      event.preventDefault(); // Sayfanın üste kaymasını engeller.
      
      const innerContent = document.getElementById('modalInnerContent');
      const modal = document.getElementById('imageModal');

      // İçeriği temizle
      innerContent.innerHTML = ''; 

      const title = "GÜMRÜK MEMURLARI TALEPLERİ";
      const content = `
        <h3 style="color: var(--accent); margin-bottom: 15px; text-align: center;">${title}</h3>
        
        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Gümrük Memuru Mesleki İtibar İstiyor:</h4>
        <p>Gümrük memurları; gümrük ve dış ticaret mevzuatının sahadaki doğrudan uygulayıcıları olup, dış ticaret işlemlerinin mevzuata uygun şekilde yürütülmesini, ülke ekonomisinin korunmasını, kamu gelirlerinin tahsilini ve kaçakçılıkla mücadelenin etkin biçimde yapılmasını sağlamaktadır. Bu kapsamda; Memur ve Veri Hazırlama ve Kontrol İşletmeni kadrolarında görev yapan personele teşkilatımız içinde “Gümrük Memuru” unvanı verilmesi, Gümrük hizmetlerinin uzmanlık gerektiren bir alan olduğu dikkate alınarak, diğer kamu kurum ve kuruluşlarından naklen atamalar veya açıktan alımlar yoluyla “Gümrük Memuru” unvanına atama yapılmasının önüne geçilmesi talep edilmektedir.</p>

        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Gümrük Memurlarına Mahrum Hak Talebi:</h4>
        <p>Gümrük Memuru unvanının ihdası halinde, Devlet Memurlarına Ödenecek Zam ve Tazminatlara İlişkin Karar’ın 1 sayılı cetvelinin 17. sırasında yer alan personelin dışına çıkılacağı için; mevcut olarak ödenen 750 puan İş Güçlüğü Zammı, 250 puana kadar Temininde Güçlük Zammı ile ilave 750 puana kadar Temininde Güçlük Zammı, 500 puana kadar İş Riski Zammı haklarından mahrum kalınabilecektir. Bu nedenle, Gümrük Müsteşarlığı bölümü kapsamında H cetveline eklenerek, Gümrük Memurlarına toplam **2.250 puan** ek ödeme yapılması talep edilmektedir.</p>
        
        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Kademe/Derece Düzenlemesi:</h4>
        <p>Gümrük Memurlarının kademe ve derecelerinin, mesleğin risk ve sorumluluk yapısı dikkate alınarak **1 ila 12** arasında düzenlenmesi talep edilmektedir. (Örnek: Sağlık Memuru, Ayniyat Saymanı vb.)</p>
        
        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Fazla Mesai ve Ek Ödemeler:</h4>
        <p>Gümrük memurları; 24 saat esasına dayalı vardiya sistemiyle, resmi ve dini bayramlar ile hafta sonu tatilleri olmaksızın görev yapmakta, yüksek iş yükü ve ağır sorumluluk altında hizmet vermektedir. Bu çerçevede, fazla mesai ücretlerinden gelir vergisi kesintisinin kaldırılması, görevin barındırdığı tehlikeler nedeniyle personele risk tazminatı ödenmesi, fiili hizmet süresi zammı kapsamında yıpranma payı hakkının tanınması ve devlet memurlarına ödenen zam ve tazminatlara ilave olarak gümrük memurlarına da ek hak sağlanması talep edilmektedir.</p>
        
        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Gümrük Uzlaşma Yönetmeliği:</h4>
        <p>Gümrük ve Dış Ticaret Bölge Müdürlükleri Uzlaşma Komisyonlarında, gümrük ve dış ticaret mevzuatını fiilen uygulayan ve komisyonun tüm sekreterya işlemlerini yürüten Gümrük Memurlarının unvanlarının da komisyon yapısına eklenmesi; bu doğrultuda ‘Gümrük Uzlaşma Komisyonu Üyelerine Ödenecek Ücrete İlişkin Esaslar’da belirtilen cetvelin yeniden düzenlenmesi talep edilmektedir.</p>

        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Kariyer - Gümrük Müşavirliği Hakkı:</h4>
        <ul>
          <li>Gümrük idaresinde en az 10 yıl çalışmış olup, bunun üç yılını şube müdürü, gümrük müdürü, gümrük muhafaza müdürü, Bölge Müdürlüklerinde bölge müdür yardımcısı görevlerinde geçirenlerden, görevlerinden istifa eden veya emekliye ayrılanlara sınav şartı aranmaksızın Gümrük Müşavirliği verilmesi.</li>
          <li>Gümrük ve dış ticaret mevzuatının uygulayıcıları arasında yer alan gümrük memurlarının mesleki deneyim ve kazanımlarının değerlendirilmesi amacıyla; 15 yıl görev yapan gümrük memurlarına Gümrük Müşavir Yardımcılığı, 25 yıl görev yapan gümrük memurlarına ise sınavsız Gümrük Müşavirliğinin eğitim, staj ve sınav şartı aranmaksızın verilmesi talep edilmektedir.</li>
        </ul>

        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Silah Talebi:</h4>
        <p>Gümrük memurları; gümrük ve dış ticaret mevzuatının sahadaki uygulayıcıları olarak kamu gelirlerinin tahsili, dış ticaretin düzenlenmesi ve kaçakçılıkla mücadelenin yürütülmesinde kritik görev üstlenmektedir. Bu görevler çoğu zaman sınır kapılarında, limanlarda, serbest bölgelerde, geçici depolama yerlerinde, antrepoda ve riskli sahalarda, 24 saat esasına dayalı vardiya sistemiyle yerine getirilmektedir.</p>
        <p>Görev esnasında gümrük memurları sıkça tehdit, şiddet ve hakaret gibi saldırılara maruz kalmakta, hatta geçmişte terör örgütü tarafından kaçırılma ve silahlı saldırı gibi ağır olaylar yaşanmıştır. Buna rağmen 640 sayılı KHK’nın 39. maddesi yalnızca bazı personel gruplarına silah taşıma yetkisi tanımış, doğrudan sahada görev yapan gümrük memurlarını kapsam dışında bırakmıştır. Bu durum, görev riskleri ile mevcut hukuki düzenleme arasında ciddi bir çelişki oluşturmaktadır.</p>
        <p>Gümrük hizmetlerinin bütünlüğü ve taşra teşkilatının güvenliği gözetilerek, 640 sayılı KHK’nın 39. maddesinde gerekli değişikliğin yapılması ve gümrük memurlarına da silah taşıma hakkının tanınması elzemdir.</p>
        
        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Ek Zam ve Tazminat Talebi (Depo/Ambar Görevleri):</h4>
        <p>Devlet Memurlarına Ödenecek Zam ve Tazminatlara İlişkin Karar ile Tasfiye Yönetmeliği kapsamında, gümrük idarelerinin kontrolü altında bulunan geçici depolama yerleri, antrepo ve ambarlarda eşya alınması, muhafazası ve teslimi işlemlerinde görev yapan personele, mevcut olarak ödenen; **500 puan** iş güçlüğü zammı, **575 puan** temininde güçlük zammı, Ambar ve sundurmalarda görev yapan personele **600 puan** iş güçlüğü zammı, ek olarak yapılan işlemlerin riski ve eşyaya zarar ziyan durumunda memura rücu edilmesinden mütevelli **1.000 puan** mali sorumluluk zammı verilmesi talep edilmektedir.</p>

        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Lisanslı Yediemin Depoları Lisans Talebi:</h4>
        <p>Lisanslı Yediemin Depoları Yönetmeliği kapsamında, gümrük idarelerinin kontrolü altında bulunan geçici depolama yerleri, antrepo ve ambarlara eşya alınması, muhafazası ve teslimi işlemlerinde görev yapan gümrük memurlarının, görevlerinden istifa eden veya emekliye ayrılanlara ilgili yönetmelik kapsamında lisans verilmesi talep edilmektedir.</p>

        <h4 style="color: var(--text); margin-top: 25px; margin-bottom: 5px;">Bilirkişilik Hakkında Düzenleme Talebi:</h4>
        <p>6754 sayılı Bilirkişilik Kanunu kapsamında, bilirkişi olma şartlarında yer alan “2-Gümrük müşaviri olmak veya kamu kurum ve kuruluşlarının merkez ve taşra teşkilatlarının gümrük ve dış ticaret ile ilgili birimlerinde muayene memuru, müdür, başmüdür, uzman, kontrolör, müfettiş olarak çalışıyor veya çalışmış olmak.” cümlesine muayene memurundan önce gelmek üzere **Gümrük Memurunun** eklenmesi talep edilmektedir.</p>
      `;

      // İçeriği innerHTML ile tek seferde yerleştiriyoruz.
      innerContent.innerHTML = content;
      
      // Ana modal pencereyi göster
      modal.style.display = 'block';
    }

    window.onclick = function(e) {
      const modal = document.getElementById('imageModal');
      if (e.target === modal) modal.style.display = 'none';
    };
  /* ===== RENK TEMALARI: koyu, aydınlık + 10 renk teması ===== */
  var THEMES = [
    {id: 'dark', name: 'Koyu', dots: ['#0d1117', '#00f6d2', '#e2e8f0']},
    {id: 'light', name: 'Aydınlık', dots: ['#e0f7ff', '#008f8a', '#1e293b']},
    {id: 'emerald', name: 'Midnight Emerald', dots: ['#0E3B2E', '#2E7D5B', '#5EBE97']},
    {id: 'coral', name: 'Sunset Coral', dots: ['#A52E36', '#E25454', '#FF806A']},
    {id: 'arctic', name: 'Arctic Ice', dots: ['#104E6F', '#1E7EA0', '#4DB6D6']},
    {id: 'sapphire', name: 'Royal Sapphire', dots: ['#0D2C8E', '#1746A2', '#3B82F6']},
    {id: 'gold', name: 'Champagne Gold', dots: ['#5C3311', '#A66B2E', '#D1A450']},
    {id: 'rose', name: 'Dusty Rose', dots: ['#6E2D40', '#98546D', '#C27C92']},
    {id: 'lime', name: 'Cyber Lime', dots: ['#1F3D0D', '#4A7C0E', '#8FD728']},
    {id: 'teal', name: 'Teal Ocean', dots: ['#0B6B6E', '#0FA3A8', '#2ED4C7']},
    {id: 'amethyst', name: 'Amethyst', dots: ['#4B1E7A', '#7038A5', '#A56DE2']},
    {id: 'copper', name: 'Burnt Copper', dots: ['#6A2E14', '#A14E22', '#D2693C']}
  ];

  function currentThemeName() {
    return document.documentElement.getAttribute('data-theme') || 'dark';
  }

  function applyTheme(name, persist) {
    var known = THEMES.some(function (t) { return t.id === name; });
    if (!known) name = 'dark';
    document.documentElement.setAttribute('data-theme', name);
    if (document.body) document.body.setAttribute('data-theme', name);
    if (persist !== false) {
      try { localStorage.setItem('theme', name); } catch (e) {}
    }
    updateThemeOptions();
  }

  function updateThemeOptions() {
    var current = currentThemeName();
    document.querySelectorAll('[data-theme-set]').forEach(function (btn) {
      var on = btn.getAttribute('data-theme-set') === current;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function buildThemeOptions() {
    var grid = document.getElementById('themePickerGrid');
    if (!grid) return;
    if (grid.dataset.ready === '1') { updateThemeOptions(); return; }
    grid.innerHTML = THEMES.map(function (t) {
      return '<button type="button" class="theme-option" data-theme-set="' + t.id + '" aria-pressed="false">' +
        '<span class="theme-dots">' + t.dots.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') +
        '</span><span class="theme-name">' + t.name + '</span></button>';
    }).join('');
    grid.dataset.ready = '1';
    grid.querySelectorAll('[data-theme-set]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyTheme(btn.getAttribute('data-theme-set'));
        closeThemePicker();
      });
    });
    updateThemeOptions();
  }

  function openThemePicker() {
    var picker = document.getElementById('themePicker');
    if (!picker) return;
    buildThemeOptions();
    picker.hidden = false;
    var btn = document.getElementById('themeToggleBtn');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    var active = picker.querySelector('.theme-option.active');
    var target = active || picker.querySelector('.theme-option');
    if (target && target.focus) target.focus();
  }

  function closeThemePicker() {
    var picker = document.getElementById('themePicker');
    if (!picker) return;
    picker.hidden = true;
    var btn = document.getElementById('themeToggleBtn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function toggleTheme() {
    var picker = document.getElementById('themePicker');
    if (picker && !picker.hidden) closeThemePicker();
    else openThemePicker();
  }

  document.addEventListener('click', function (e) {
    var picker = document.getElementById('themePicker');
    if (!picker || picker.hidden) return;
    if (e.target && e.target.id === 'themePickerClose') { closeThemePicker(); return; }
    if (picker.contains(e.target)) return;
    var btn = document.getElementById('themeToggleBtn');
    if (btn && btn.contains(e.target)) return;
    closeThemePicker();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var picker = document.getElementById('themePicker');
      if (picker && !picker.hidden) closeThemePicker();
    }
  });

  function initTheme() {
    var saved = 'dark';
    try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
    applyTheme(saved, false);
    buildThemeOptions();
  }
  initTheme();

  // Sayfa yüklendiğinde favorileri kur
  function initFavorites() {
      // Tüm kartlara (normal ve dikey) yıldız ekle
      document.querySelectorAll('.link-card, .link-card-vertical').forEach((card, index) => {
          const cardId = 'card-' + index;
          card.setAttribute('data-id', cardId);
          
          const star = document.createElement('button');
          star.innerHTML = '★';
          star.className = 'fav-btn';
          star.title = "Favorilere Ekle/Çıkar";
          star.onclick = (e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleFavorite(cardId);
          };
          card.appendChild(star);
      });
      loadFavorites();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initFavorites);
  else initFavorites();

  function toggleFavorite(id) {
      let favs = JSON.parse(localStorage.getItem('gumrukFavs') || '[]');
      if (favs.includes(id)) {
          favs = favs.filter(f => f !== id);
      } else {
          favs.push(id);
      }
      localStorage.setItem('gumrukFavs', JSON.stringify(favs));
      loadFavorites();
  }

  function loadFavorites() {
      const favs = JSON.parse(localStorage.getItem('gumrukFavs') || '[]');
      const favoritesList = document.getElementById('favorites-list');
      
      // Yıldızları güncelle
      document.querySelectorAll('.fav-btn').forEach(btn => {
          const id = btn.parentElement.getAttribute('data-id');
          btn.classList.toggle('active', favs.includes(id));
      });

      // Favoriler sekmesini doldur
      if (favs.length === 0) {
          favoritesList.innerHTML = '<p style="color:var(--muted); grid-column: 1/-1; padding: 20px;">Henüz favori eklemediniz.</p>';
      } else {
          favoritesList.innerHTML = '';
          favs.forEach(id => {
              const originalCard = document.querySelector(`[data-id="${id}"]`);
              if (originalCard) {
                  const clone = originalCard.cloneNode(true);
                  // Klonun tıklama olayını tekrar bağla
                  clone.querySelector('.fav-btn').onclick = (e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleFavorite(id);
                  };
                  favoritesList.appendChild(clone);
              }
          });
      }
  }
  // Arama fonksiyonunu bu şekilde güncelleyin
  document.getElementById('superSearch').addEventListener('input', function(e) {
    const term = e.target.value.toLowerCase();
    const sections = document.querySelectorAll('.tab-content');
    const body = document.body;

    if (term.length > 0) {
      body.classList.add('search-mode');
      sections.forEach(section => {
        let hasVisibleItem = false;
        
        // Bölüm içindeki tüm kartları ve satırları tara
        const items = section.querySelectorAll('.link-card, .link-card-vertical, tr');
        items.forEach(item => {
          const text = item.innerText.toLowerCase();
          if (text.includes(term)) {
            // Önemli: display:flex veya block yerine boş bırakıyoruz ki CSS kendi kuralını uygulasın
            item.style.display = ""; 
            hasVisibleItem = true;
          } else {
            item.style.display = "none";
          }
        });

        // Eğer eşleşme varsa section'ı zorla göster, yoksa gizle
        if (hasVisibleItem) {
          section.style.setProperty('display', 'block', 'important');
          section.classList.add('active');
        } else {
          section.style.display = "none";
          section.classList.remove('active');
        }
      });
    } else {
      // Arama kutusu boşaldığında her şeyi tertemiz sıfırla
      body.classList.remove('search-mode');
      
      sections.forEach(s => {
          // Tüm manuel verilmiş stilleri temizle
          s.style.removeProperty('display');
          s.classList.remove('active');
          
          // İçerideki öğelerin gizliliğini kaldır
          s.querySelectorAll('.link-card, .link-card-vertical, tr').forEach(item => {
              item.style.display = ""; 
          });
      });
      
      // Sadece butonun seçili olduğu aktif sekmeyi geri getir
      const activeBtn = document.querySelector('.tab-button.active');
      if(activeBtn) {
        const activeTabId = activeBtn.getAttribute('data-tab');
        const activeContent = document.getElementById(activeTabId);
        if(activeContent) {
            activeContent.classList.add('active');
            // CSS'teki varsayılan görünürlüğe dönmesini sağla
            activeContent.style.removeProperty('display');
        }
      }
    }
  });


  // --- NOT DEFTERİ KAYDETME MOTORU ---
  // 1. Sidebar'ı açıp kapatan fonksiyon
  function toggleNotes() {
      const sidebar = document.getElementById('notesSidebar');
      if (sidebar) sidebar.classList.toggle('active');
  }

  // 2. Sayfa yüklendiğinde ve yazarken çalışan sistem
  function initNotes() {
      const noteArea = document.getElementById('noteInput');
      const statusText = document.getElementById('saveStatus');

      // Hafızadan notu yükle
      const savedData = localStorage.getItem('gumrukNotlari');
      if (savedData && noteArea) {
          noteArea.value = savedData;
      }

      // Yazarken anlık kaydet
      if (noteArea) {
          noteArea.addEventListener('input', function() {
              localStorage.setItem('gumrukNotlari', noteArea.value);
              
              if (statusText) {
                  statusText.innerText = "💾 Kaydedildi...";
                  setTimeout(() => {
                      statusText.innerText = "Otomatik kaydediliyor...";
                  }, 1000);
              }
          });
      }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initNotes);
  else initNotes();
  // Döviz Kurlarını Çeken Sistem
  async function dovizCek() {
      try {
          const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
          const data = await response.json();
          
          const usd = data.rates.TRY;
          const eur = (usd / data.rates.EUR).toFixed(4);
          const gbp = (usd / data.rates.GBP).toFixed(4);

          if(document.getElementById('usd-rate')) document.getElementById('usd-rate').innerText = usd.toFixed(4) + " ₺";
          if(document.getElementById('eur-rate')) document.getElementById('eur-rate').innerText = eur + " ₺";
          if(document.getElementById('gbp-rate')) document.getElementById('gbp-rate').innerText = gbp + " ₺";
      } catch (error) {
          console.log("Kur çekilemedi.");
      }
  }


  // Sayfa açıldığında kurları getir
  dovizCek();
  // 5 dakikada bir güncelle
  setInterval(dovizCek, 600000);
  // --- MOTOR BİTİŞİ ---

  

// ===================== ORIJINAL SCRIPT 3 =====================

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(console.error);
    });
  }

  function installPwa() {
    const installBtn = document.getElementById('installPwaBtn');
    if (installBtn) installBtn.style.display = 'none';
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.deferredPrompt = e;
    const installBtn = document.getElementById('installPwaBtn');
    if (installBtn) installBtn.style.display = 'flex';
  });

  window.addEventListener('appinstalled', () => {
    const installBtn = document.getElementById('installPwaBtn');
    if (installBtn) installBtn.style.display = 'none';
  });
  

// ===================== ORIJINAL SCRIPT 4 =====================

  function masaustuneKısayolOlustur() {
      const urlIcerigi = "[InternetShortcut]\r\nURL=https://serhansaygn-a11y.github.io/gumruk-memuru/\r\nIconIndex=0";
      const blob = new Blob([urlIcerigi], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.style.display = 'none';
      a.href = url;
      a.download = "Gümrük_Paneli.url";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
  }
  

// ===================== ORIJINAL SCRIPT 5 =====================

  // --- PDF İŞLEM MOTORU BAŞLANGIÇ ---
  let secilenDosyalar = [];

  function togglePdfPanel() {
      const panel = document.getElementById('pdfPanel');
      if(panel) panel.style.display = (panel.style.display === "block") ? "none" : "block";
  }

  function dosyaSecildi() {
      const input = document.getElementById('pdfInput');
      const list = document.getElementById('fileList');
      secilenDosyalar = Array.from(input.files);
      list.innerHTML = secilenDosyalar.map(f => "📄 " + f.name).join("<br>");
  }

  async function pdfIsle(mod) {
      if (secilenDosyalar.length === 0) { alert("Önce dosya seçin!"); return; }
      try {
          if (mod === 'birleştir') {
              const resultPdf = await PDFLib.PDFDocument.create();
              for (const f of secilenDosyalar) {
                  const doc = await PDFLib.PDFDocument.load(await f.arrayBuffer());
                  const pages = await resultPdf.copyPages(doc, doc.getPageIndices());
                  pages.forEach(p => resultPdf.addPage(p));
              }
              indirPdf(await resultPdf.save(), "Birleştirilmiş_Gümrük.pdf");
          } 
          else if (mod === 'ayır') {
              const prog = document.getElementById('pdfProgress');
              let sayfaNo = 0;
              for (let i = 0; i < secilenDosyalar.length; i++) {
                  const f = secilenDosyalar[i];
                  try {
                      const doc = await PDFLib.PDFDocument.load(await f.arrayBuffer());
                      const pageCount = doc.getPageCount();
                      for (let p = 0; p < pageCount; p++) {
                          if (prog) prog.textContent = "Sayfa ayırma: " + (sayfaNo + 1) + " (dosya " + (i + 1) + "/" + secilenDosyalar.length + ")";
                          const subDoc = await PDFLib.PDFDocument.create();
                          const [page] = await subDoc.copyPages(doc, [p]);
                          subDoc.addPage(page);
                          indirPdf(await subDoc.save(), `Sayfa_${sayfaNo + 1}_${f.name}`);
                          sayfaNo++;
                          await new Promise(r => setTimeout(r, 250));
                      }
                  } catch (e) {
                      if (prog) prog.textContent = "Hata (dosya " + (i + 1) + "/" + secilenDosyalar.length + "): " + f.name + " - " + e.message;
                  }
              }
          }
          else if (mod === 'küçült') {
              for (let i = 0; i < secilenDosyalar.length; i++) {
                  const f = secilenDosyalar[i];
                  try {
                      const prog = document.getElementById('pdfProgress');
                      if (prog) prog.textContent = "Yapısal küçültme: " + (i + 1) + "/" + secilenDosyalar.length + " - " + f.name;
                      const doc = await PDFLib.PDFDocument.load(await f.arrayBuffer());
                      const saved = await doc.save({ useObjectStreams: true });
                      indirPdf(saved, "Küçültülmüş_" + f.name);
                      await new Promise(r => setTimeout(r, 350));
                  } catch (e) {
                      const prog = document.getElementById('pdfProgress');
                      if (prog) prog.textContent = "Hata (" + (i + 1) + "/" + secilenDosyalar.length + "): " + f.name + " - " + e.message;
                  }
              }
          }
          else if (mod === 'sıkıştır') {
              for (let i = 0; i < secilenDosyalar.length; i++) {
                  const f = secilenDosyalar[i];
                  try {
                      const prog = document.getElementById('pdfProgress');
                      if (prog) prog.textContent = "Boyut küçültme: " + (i + 1) + "/" + secilenDosyalar.length + " - " + f.name;
                      await pdfBoyutKucult(f);
                      await new Promise(r => setTimeout(r, 350));
                  } catch (e) {
                      const prog = document.getElementById('pdfProgress');
                      if (prog) prog.textContent = "Hata (" + (i + 1) + "/" + secilenDosyalar.length + "): " + f.name + " - " + e.message;
                  }
              }
          }
          else if (mod === 'word') {
              for (let i = 0; i < secilenDosyalar.length; i++) {
                  const f = secilenDosyalar[i];
                  try {
                      const prog = document.getElementById('pdfProgress');
                      if (prog) prog.textContent = "PDF → Word: " + (i + 1) + "/" + secilenDosyalar.length + " - " + f.name;
                      await pdfToWord(f);
                      await new Promise(r => setTimeout(r, 350));
                  } catch (e) {
                      const prog = document.getElementById('pdfProgress');
                      if (prog) prog.textContent = "Hata (" + (i + 1) + "/" + secilenDosyalar.length + "): " + f.name + " - " + e.message;
                  }
              }
          }
          else if (mod === 'excel') {
              for (let i = 0; i < secilenDosyalar.length; i++) {
                  const f = secilenDosyalar[i];
                  try {
                      const prog = document.getElementById('pdfProgress');
                      if (prog) prog.textContent = "PDF → Excel: " + (i + 1) + "/" + secilenDosyalar.length + " - " + f.name;
                      await pdfToExcel(f);
                      await new Promise(r => setTimeout(r, 350));
                  } catch (e) {
                      const prog = document.getElementById('pdfProgress');
                      if (prog) prog.textContent = "Hata (" + (i + 1) + "/" + secilenDosyalar.length + "): " + f.name + " - " + e.message;
                  }
              }
          }
      } catch (e) {
          const progress = document.getElementById('pdfProgress');
          if (progress) progress.textContent = '';
          alert("Hata oluştu: " + e.message);
      }
  }

  async function pdfBoyutKucult(file) {
      if (!window.pdfjsLib) throw new Error("PDF sıkıştırma bileşeni yüklenemedi.");
      pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

      const presets = {
          small: { scale: 1.05, quality: 0.48 },
          balanced: { scale: 1.35, quality: 0.68 },
          quality: { scale: 1.7, quality: 0.84 }
      };
      const preset = presets[document.getElementById('pdfCompressionQuality').value] || presets.balanced;
      const progress = document.getElementById('pdfProgress');
      const sourceBytes = new Uint8Array(await file.arrayBuffer());
      const sourcePdf = await pdfjsLib.getDocument({ data: sourceBytes }).promise;
      const resultPdf = await PDFLib.PDFDocument.create();

      for (let pageNo = 1; pageNo <= sourcePdf.numPages; pageNo++) {
          progress.textContent = "Sıkıştırılıyor: " + pageNo + " / " + sourcePdf.numPages;
          const sourcePage = await sourcePdf.getPage(pageNo);
          const originalViewport = sourcePage.getViewport({ scale: 1 });
          const renderViewport = sourcePage.getViewport({ scale: preset.scale });
          const canvas = document.createElement('canvas');
          canvas.width = Math.ceil(renderViewport.width);
          canvas.height = Math.ceil(renderViewport.height);
          const context = canvas.getContext('2d', { alpha: false });
          context.fillStyle = '#ffffff';
          context.fillRect(0, 0, canvas.width, canvas.height);
          await sourcePage.render({ canvasContext: context, viewport: renderViewport }).promise;

          const jpegBlob = await new Promise((resolve, reject) => {
              canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Sayfa görseli oluşturulamadı.")), 'image/jpeg', preset.quality);
          });
          const jpeg = await resultPdf.embedJpg(await jpegBlob.arrayBuffer());
          const page = resultPdf.addPage([originalViewport.width, originalViewport.height]);
          page.drawImage(jpeg, { x: 0, y: 0, width: originalViewport.width, height: originalViewport.height });
          canvas.width = 1;
          canvas.height = 1;
          sourcePage.cleanup();
      }

      const resultBytes = await resultPdf.save({ useObjectStreams: true });
      const oldSize = (file.size / 1048576).toFixed(2);
      const newSize = (resultBytes.length / 1048576).toFixed(2);
      const gain = Math.round((1 - resultBytes.length / file.size) * 100);
      progress.textContent = gain > 0
          ? "Tamamlandı: " + oldSize + " MB → " + newSize + " MB (%" + gain + " küçüldü)"
          : "Tamamlandı: " + oldSize + " MB → " + newSize + " MB (bu PDF küçülmedi)";
      indirPdf(resultBytes, "Sıkıştırılmış_" + file.name);
  }

  async function pdfMetinSatirlari(file) {
      if (!window.pdfjsLib) throw new Error("PDF okuma bileşeni yüklenemedi.");
      pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      const progress = document.getElementById('pdfProgress');
      const source = await pdfjsLib.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
      const pages = [];
      for (let pageNo = 1; pageNo <= source.numPages; pageNo++) {
          progress.textContent = "Metin çıkarılıyor: " + pageNo + " / " + source.numPages;
          const page = await source.getPage(pageNo);
          const content = await page.getTextContent();
          const items = content.items
              .filter(item => item.str && item.str.trim())
              .map(item => ({ text: item.str.trim(), x: item.transform[4], y: item.transform[5] }))
              .sort((a, b) => Math.abs(b.y - a.y) > 3 ? b.y - a.y : a.x - b.x);
          const rows = [];
          for (const item of items) {
              let row = rows.find(existing => Math.abs(existing.y - item.y) <= 3);
              if (!row) { row = { y: item.y, cells: [] }; rows.push(row); }
              row.cells.push(item);
          }
          rows.sort((a,b) => b.y - a.y).forEach(row => row.cells.sort((a,b) => a.x - b.x));
          pages.push(rows.map(row => row.cells.map(cell => cell.text)));
          page.cleanup();
      }
      if (!pages.some(page => page.some(row => row.length))) throw new Error("Bu PDF'de seçilebilir metin bulunamadı. Belge taranmış olabilir.");
      return pages;
  }

  function guvenliDosyaAdi(name) {
      return name.replace(/\.pdf$/i, '').replace(/[\\/:*?"<>|]+/g, '_');
  }

  async function pdfToWord(file) {
      const pages = await pdfMetinSatirlari(file);
      const escapeHtml = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
      const body = pages.map((page, index) =>
          `<section class="page"><h2>Sayfa ${index + 1}</h2>${page.map(row => `<p>${row.map(escapeHtml).join(' ')}</p>`).join('')}</section>`
      ).join('');
      const html = `<!doctype html><html><head><meta charset="utf-8"><style>body{font-family:Calibri,Arial,sans-serif;font-size:11pt;line-height:1.35}.page{page-break-after:always}.page:last-child{page-break-after:auto}h2{font-size:12pt;color:#555}p{margin:0 0 5pt}</style></head><body>${body}</body></html>`;
      const blob = new Blob(['\ufeff', html], { type:'application/msword;charset=utf-8' });
      indirDosya(blob, guvenliDosyaAdi(file.name) + '_Word.doc');
      document.getElementById('pdfProgress').textContent = "Word belgesi hazırlandı.";
  }

  async function pdfToExcel(file) {
      if (!window.XLSX) throw new Error("Excel dönüştürme bileşeni yüklenemedi.");
      const pages = await pdfMetinSatirlari(file);
      const workbook = XLSX.utils.book_new();
      pages.forEach((rows, index) => {
          const sheet = XLSX.utils.aoa_to_sheet(rows);
          const maxColumns = Math.max(1, ...rows.map(row => row.length));
          sheet['!cols'] = Array.from({length:maxColumns}, (_, column) => ({
              wch: Math.min(45, Math.max(12, ...rows.map(row => String(row[column] || '').length + 2)))
          }));
          XLSX.utils.book_append_sheet(workbook, sheet, ('Sayfa ' + (index + 1)).slice(0,31));
      });
      XLSX.writeFile(workbook, guvenliDosyaAdi(file.name) + '_Excel.xlsx', { compression:true });
      document.getElementById('pdfProgress').textContent = "Excel çalışma kitabı hazırlandı.";
  }

  function indirDosya(blob, name) {
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.href = url; link.download = name; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function indirPdf(bytes, name) {
      const blob = new Blob([bytes], { type: "application/pdf" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  // --- PDF İŞLEM MOTORU BİTİŞ ---

  // SAAT VE TARİH MOTORU
  function zamaniBaslat() {
      const zamanElement = document.getElementById('canli-zaman');
      if (!zamanElement) return;

      function guncelle() {
          const simdi = new Date();
          const gun = String(simdi.getDate()).padStart(2, '0');
          const ay = String(simdi.getMonth() + 1).padStart(2, '0');
          const yil = simdi.getFullYear();
          const saat = String(simdi.getHours()).padStart(2, '0');
          const dakika = String(simdi.getMinutes()).padStart(2, '0');
          const saniye = String(simdi.getSeconds()).padStart(2, '0');
          const gunler = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
          const gunAdi = gunler[simdi.getDay()];

          zamanElement.innerText = `${gun}.${ay}.${yil} ${gunAdi} | ${saat}:${dakika}:${saniye}`;
      }

      setInterval(guncelle, 1000);
      guncelle();
  }

  // Sayfa hazır olduğunda çalıştır
  if (document.readyState === 'complete') {
      zamaniBaslat();
  } else {
      window.addEventListener('load', zamaniBaslat);
  }

  // Kurları canlı tutma motoru
  setInterval(function() {
      if (typeof fetchCurrencies === "function") {
          fetchCurrencies();
          console.log("Kurlar canlı olarak güncellendi.");
      }
  }, 300000); // 300.000 milisaniye = 5 Dakika

      
  

// ===================== ORIJINAL SCRIPT 6 =====================

    let bistWidgetLoaded = false;
    let bistWidgetTheme = '';
    let bistCurrentSymbol = '';
    function createBistWidget(source, config) {
      const host = document.getElementById('bist100Widget');
      const container = document.createElement('div');
      container.className = 'tradingview-widget-container';
      const widget = document.createElement('div');
      widget.className = 'tradingview-widget-container__widget';
      container.appendChild(widget);
      host.replaceChildren(container);
      const script = document.createElement('script');
      script.src = source;
      script.type = 'text/javascript';
      script.async = true;
      script.textContent = JSON.stringify(config);
      container.appendChild(script);
    }
    function loadBist100Widget(force) {
      const currentTheme = document.body.dataset.theme === 'light' ? 'light' : 'dark';
      if (!force && bistWidgetLoaded && bistWidgetTheme === currentTheme && !bistCurrentSymbol) return;
      bistCurrentSymbol = '';
      createBistWidget('https://s3.tradingview.com/external-embedding/embed-widget-screener.js', {
        width:'100%', height:'100%', defaultColumn:'overview',
        defaultScreen:'top_gainers', showToolbar:true, locale:'tr',
        market:'turkey', colorTheme:currentTheme,
        isTransparent:false
      });
      bistWidgetLoaded = true;
      bistWidgetTheme = currentTheme;
      document.getElementById('bistViewLabel').textContent = 'BIST hisseleri • Günlük performans sıralaması';
      updateBistFavoriteButton();
    }
    function normalizeBistSymbol(value) {
      return value.toLocaleUpperCase('tr-TR').replace(/İ/g,'I').replace(/[^A-Z0-9.]/g,'').slice(0,12);
    }
    function searchBistSymbol(event) {
      if (event) event.preventDefault();
      const input = document.getElementById('bistSymbolInput');
      const symbol = normalizeBistSymbol(input.value);
      if (symbol.length < 2) {
        document.getElementById('bistViewLabel').textContent = 'Geçerli bir hisse kodu yazın. Örnek: THYAO';
        input.focus();
        return;
      }
      input.value = symbol;
      showBistSymbol(symbol);
    }
    function showBistSymbol(symbol) {
      symbol = normalizeBistSymbol(symbol);
      if (!symbol) return;
      bistCurrentSymbol = symbol;
      const currentTheme = document.body.dataset.theme === 'light' ? 'light' : 'dark';
      createBistWidget('https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js', {
        symbols:[[symbol,'BIST:' + symbol + '|1D']], chartOnly:false,
        width:'100%', height:'100%', autosize:true, locale:'tr',
        colorTheme:currentTheme, isTransparent:false, chartType:'area',
        lineWidth:2, dateRanges:['1d|1','1m|30','3m|60','12m|1D','all|1M']
      });
      bistWidgetLoaded = true;
      bistWidgetTheme = currentTheme;
      document.getElementById('bistSymbolInput').value = symbol;
      document.getElementById('bistViewLabel').textContent = symbol + ' • Hisse detayı ve fiyat grafiği';
      updateBistFavoriteButton();
    }
    function getBistFavorites() {
      try { return JSON.parse(localStorage.getItem('bistFavorites') || '[]').filter(item => typeof item === 'string'); }
      catch (_) { return []; }
    }
    function renderBistFavorites() {
      const host = document.getElementById('bistFavorites');
      const line = document.getElementById('bistFavoritesLine');
      const favorites = getBistFavorites();
      line.classList.toggle('empty', !favorites.length);
      if (!favorites.length) { host.innerHTML = ''; return; }
      host.innerHTML = '';
      favorites.forEach(symbol => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'bist-favorite-chip';
        button.textContent = '★ ' + symbol;
        button.addEventListener('click', () => showBistSymbol(symbol));
        host.appendChild(button);
      });
    }
    function updateBistFavoriteButton() {
      const button = document.getElementById('bistFavoriteBtn');
      button.disabled = !bistCurrentSymbol;
      const active = bistCurrentSymbol && getBistFavorites().includes(bistCurrentSymbol);
      button.classList.toggle('active', Boolean(active));
      button.textContent = active ? '★ Favoriden Çıkar' : '☆ Favoriye Ekle';
    }
    function toggleBistFavorite() {
      if (!bistCurrentSymbol) return;
      const favorites = getBistFavorites();
      const index = favorites.indexOf(bistCurrentSymbol);
      if (index >= 0) favorites.splice(index,1); else favorites.unshift(bistCurrentSymbol);
      localStorage.setItem('bistFavorites', JSON.stringify(favorites.slice(0,20)));
      renderBistFavorites();
      updateBistFavoriteButton();
    }
    function showBistRanking() {
      document.getElementById('bistSymbolInput').value = '';
      loadBist100Widget(true);
    }
    function openBist100() {
      const modal = document.getElementById('bist100Modal');
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      loadBist100Widget();
      renderBistFavorites();
      setTimeout(() => modal.querySelector('.bist100-close').focus(), 40);
    }
    function closeBist100() {
      document.getElementById('bist100Modal').classList.remove('active');
      document.body.style.overflow = '';
      document.getElementById('bist100Toggle').focus();
    }
    document.getElementById('bist100Modal').addEventListener('click', event => { if(event.target.id === 'bist100Modal') closeBist100(); });
    document.addEventListener('keydown', event => { if(event.key === 'Escape' && document.getElementById('bist100Modal').classList.contains('active')) closeBist100(); });
    new MutationObserver(mutations => {
      if (!mutations.some(item => item.attributeName === 'data-theme')) return;
      if (!document.getElementById('bist100Modal').classList.contains('active')) return;
      bistWidgetLoaded = false;
      if (bistCurrentSymbol) showBistSymbol(bistCurrentSymbol); else loadBist100Widget(true);
    }).observe(document.body, { attributes:true, attributeFilter:['data-theme'] });
  

// ===================== ORIJINAL SCRIPT 7 =====================

  (() => {
    const root = document.getElementById('personel-vardiya');
    if (!root) return;
    const storageKey = 'gumrukVardiyaTakvimiV2';
    const legacyStorageKey = 'gumrukVardiyaTakvimiV1';
    const temporaryStorageKey = 'gumrukGeciciGorevV1';
    const dayNames = ['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
    const monthNames = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
    const roleNames = { day:'Gündüz', night:'Gece', rest:'İstirahat' };
    const defaultAssignments = [{day:1,night:2,rest:3},{day:1,night:2,rest:3},{day:3,night:1,rest:2},{day:3,night:1,rest:2},{day:2,night:3,rest:1},{day:2,night:3,rest:1}];
    let viewDate = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    let draftAssignments = defaultAssignments.map(item=>({...item}));
    let lastReportRows = [];

    const el = id => document.getElementById(id);
    const pad = value => String(value).padStart(2,'0');
    const toKey = date => `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
    const fromKey = value => { const [y,m,d] = value.split('-').map(Number); return new Date(y,m-1,d); };
    const toDateOnly = date => new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const addDays = (date, amount) => new Date(date.getFullYear(), date.getMonth(), date.getDate()+amount);
    const dayDiff = (dateA,dateB) => Math.round((toDateOnly(dateA)-toDateOnly(dateB))/86400000);
    const mod = (value,size) => ((value%size)+size)%size;
    const groupLabel = group => `${group}. grup`;
    const readConfig = () => { try {
      const data=JSON.parse(localStorage.getItem(storageKey)||'null');
      if(data && data.start && Array.isArray(data.assignments) && data.assignments.length===6) return data;
      const legacy=JSON.parse(localStorage.getItem(legacyStorageKey)||'null');
      if(legacy && legacy.start && Array.isArray(legacy.days) && legacy.days.length===6){const migrated={start:legacy.start,group:Number(legacy.group)||1,assignments:legacy.days.map(value=>derivedGroups(Number(value)))};writeConfig(migrated);return migrated;}
      return null;
    } catch { return null; } };
    const writeConfig = data => { try { localStorage.setItem(storageKey,JSON.stringify(data)); } catch {} };
    const readTemporary = () => { try { const data=JSON.parse(localStorage.getItem(temporaryStorageKey)||'null'); return data && data.start && Number(data.days)>0 ? {start:data.start,days:Number(data.days)} : null; } catch { return null; } };
    const writeTemporary = data => { try { localStorage.setItem(temporaryStorageKey,JSON.stringify(data)); } catch {} };
    const derivedGroups = dayGroup => ({day:dayGroup,night:(dayGroup%3)+1,rest:((dayGroup+1)%3)+1});

    function currentDraftStart() { return fromKey(el('shiftStartDate').value || toKey(new Date())); }
    function renderTemplate() {
      const start=currentDraftStart();
      const options=value=>[1,2,3].map(group=>`<option value="${group}" ${group===value?'selected':''}>${group}. Grup</option>`).join('');
      el('shiftTemplateGrid').innerHTML=draftAssignments.map((groups,index)=>{
        const date=addDays(start,index);
        return `<div class="shift-day-template" data-shift-template="${index}"><time>${pad(date.getDate())}.${pad(date.getMonth()+1)}.${date.getFullYear()} · ${dayNames[date.getDay()]}</time><label class="shift-role day"><span>Gündüz</span><select data-shift-role-select="${index}" data-shift-role="day">${options(groups.day)}</select></label><label class="shift-role night"><span>Gece</span><select data-shift-role-select="${index}" data-shift-role="night">${options(groups.night)}</select></label><label class="shift-role rest"><span>İstirahat</span><select data-shift-role-select="${index}" data-shift-role="rest">${options(groups.rest)}</select></label></div>`;
      }).join('');
    }

    function assignmentFor(date,config) {
      const index=mod(dayDiff(date,fromKey(config.start)),6);
      return {index,...config.assignments[index]};
    }
    function roleForGroup(assignment,group) {
      if(assignment.day===group) return 'day'; if(assignment.night===group) return 'night'; return 'rest';
    }
    function allDutiesMarkup(assignment,myGroup) { const icons={day:'☀',night:'☾',rest:'⌂'}; return `<div class="shift-duty-list">${['day','night','rest'].map(role=>`<div class="shift-duty-line ${role}"><span class="icon">${icons[role]}</span><span class="label">${roleNames[role]}</span><strong class="${assignment[role]===myGroup?'mine':''}">${groupLabel(assignment[role])}</strong></div>`).join('')}</div>`; }

    function renderToday(config) {
      const today=new Date(); const tomorrow=addDays(today,1); const myGroup=Number(config.group);
      const todayRole=roleForGroup(assignmentFor(today,config),myGroup); const tomorrowRole=roleForGroup(assignmentFor(tomorrow,config),myGroup);
      let counts={day:0,night:0,rest:0}; const last=new Date(viewDate.getFullYear(),viewDate.getMonth()+1,0).getDate();
      for(let d=1;d<=last;d++) counts[roleForGroup(assignmentFor(new Date(viewDate.getFullYear(),viewDate.getMonth(),d),config),myGroup)]++;
      el('shiftTodayStrip').innerHTML=`<div class="shift-stat ${todayRole}"><small>Bugün · ${dayNames[today.getDay()]}</small><strong>${roleNames[todayRole]}</strong></div><div class="shift-stat ${tomorrowRole}"><small>Yarın</small><strong>${roleNames[tomorrowRole]}</strong></div><div class="shift-stat"><small>Benim grubum</small><strong>${groupLabel(myGroup)}</strong></div><div class="shift-stat"><small>Bu ay</small><strong>${counts.day} G · ${counts.night} N · ${counts.rest} İ</strong></div>`;
    }

    function renderTemporaryResult() {
      const result=el('shiftTemporaryResult'), data=readTemporary();
      if(!data){result.innerHTML='<strong>Başlangıç ve süreyi seçin</strong><span>Başlangıç tarihi 1. gün sayılır.</span>';return;}
      const start=toDateOnly(fromKey(data.start));
      const end=toDateOnly(addDays(start,data.days-1));
      const today=toDateOnly(new Date());
      const before=dayDiff(start,today);
      const remaining=Math.max(0, dayDiff(end,today));
      let status='';
      if(before>0) status=`Başlamasına ${before} gün`;
      else if(remaining>0) status=`Şafak ${remaining}`;
      else if(remaining===0) status='Şafak 0 · Son gün';
      else status='Görev tamamlandı';
      result.innerHTML=`<strong>${status}</strong><span>${start.toLocaleDateString('tr-TR')} → ${end.toLocaleDateString('tr-TR')} · ${data.days} gün</span>`;
    }

    function renderCalendar() {
      const config=readConfig(); if(!config){showSetup();return;}
      el('shiftSetupPanel').hidden=true; el('shiftCalendarPanel').hidden=false;
      el('shiftMonthLabel').textContent=`${monthNames[viewDate.getMonth()]} ${viewDate.getFullYear()}`;
      el('shiftCycleInfo').textContent=`${groupLabel(Number(config.group))} · Başlangıç ${fromKey(config.start).toLocaleDateString('tr-TR')}`;
      const first=new Date(viewDate.getFullYear(),viewDate.getMonth(),1); const mondayOffset=(first.getDay()+6)%7; const gridStart=addDays(first,-mondayOffset); const today=new Date(); const todayKey=toKey(today); const yesterdayKey=toKey(addDays(today,-1)); const tomorrowKey=toKey(addDays(today,1)); const myGroup=Number(config.group); const temporary=readTemporary(); const temporaryStartKey=temporary?.start||''; const temporaryEndKey=temporary?toKey(addDays(fromKey(temporary.start),temporary.days-1)):'';
      let html='';
      for(let i=0;i<42;i++){
        const date=addDays(gridStart,i); const assignment=assignmentFor(date,config); const outside=date.getMonth()!==viewDate.getMonth(); const key=toKey(date);
        const dateState=key===todayKey?'today':key===yesterdayKey?'yesterday':key===tomorrowKey?'tomorrow':''; const temporaryState=`${key===temporaryStartKey?' temporary-start':''}${key===temporaryEndKey?' temporary-end':''}`; const tags=[]; if(dateState) tags.push(dateState==='today'?'BUGÜN':dateState==='yesterday'?'DÜN':'YARIN'); if(key===temporaryStartKey) tags.push('1. GÜN'); if(key===temporaryEndKey) tags.push(`${temporary.days}. GÜN`);
        html+=`<div class="shift-calendar-day ${outside?'outside':''} ${dateState}${temporaryState}"><div class="shift-date-number"><span>${date.getDate()}</span>${tags.length?`<em>${tags.join(' · ')}</em>`:''}</div>${allDutiesMarkup(assignment,myGroup)}</div>`;
      }
      el('shiftMonthGrid').innerHTML=html; renderToday(config); renderTemporaryResult(); setDefaultReportRange();
    }

    function setDefaultReportRange() {
      if(el('shiftRangeStart').value && el('shiftRangeEnd').value) return;
      const start=new Date(viewDate.getFullYear(),viewDate.getMonth(),1); const end=new Date(viewDate.getFullYear(),viewDate.getMonth()+1,0);
      el('shiftRangeStart').value=toKey(start); el('shiftRangeEnd').value=toKey(end);
    }

    function generateReport() {
      const config=readConfig(); const message=el('shiftReportMessage'); const startValue=el('shiftRangeStart').value; const endValue=el('shiftRangeEnd').value;
      if(!config || !startValue || !endValue){message.textContent='Başlangıç ve bitiş tarihini seçin.';message.classList.add('error');return;}
      const start=fromKey(startValue), end=fromKey(endValue), total=dayDiff(end,start)+1;
      if(total<1 || total>366){message.textContent='Bitiş tarihi başlangıçtan sonra olmalı; en fazla 366 günlük tablo oluşturabilirsiniz.';message.classList.add('error');return;}
      const today=new Date(), todayKey=toKey(today), yesterdayKey=toKey(addDays(today,-1)), tomorrowKey=toKey(addDays(today,1)), myGroup=Number(config.group);
      lastReportRows=[]; let body='';
      for(let i=0;i<total;i++){
        const date=addDays(start,i), key=toKey(date), assignment=assignmentFor(date,config), myRole=roleForGroup(assignment,myGroup), state=key===todayKey?'today':key===yesterdayKey?'yesterday':key===tomorrowKey?'tomorrow':'';
        const row={key,dateText:date.toLocaleDateString('tr-TR'),dayName:dayNames[date.getDay()],day:groupLabel(assignment.day),night:groupLabel(assignment.night),rest:groupLabel(assignment.rest),myRole, myRoleText:roleNames[myRole]}; lastReportRows.push(row);
        body+=`<tr class="${state}"><td>${row.dateText}</td><td>${row.dayName}</td><td>${row.day}</td><td>${row.night}</td><td>${row.rest}</td><td><span class="shift-report-status ${myRole}">${row.myRoleText}</span></td></tr>`;
      }
      el('shiftReportTable').querySelector('tbody').innerHTML=body; el('shiftReportWrap').hidden=false; el('shiftExportExcel').disabled=false; message.textContent=`${start.toLocaleDateString('tr-TR')} – ${end.toLocaleDateString('tr-TR')} arasında ${total} günlük vardiya tablosu oluşturuldu.`; message.classList.remove('error');
    }

    function exportReportToExcel() {
      if(!lastReportRows.length) return;
      const rows=lastReportRows.map(row=>`<tr><td>${row.dateText}</td><td>${row.dayName}</td><td>${row.day}</td><td>${row.night}</td><td>${row.rest}</td><td>${row.myRoleText}</td></tr>`).join('');
      const config=readConfig(); const html=`<!doctype html><html><head><meta charset="utf-8"><style>table{border-collapse:collapse;font-family:Calibri,Arial}th,td{border:1px solid #888;padding:7px}th{background:#0bbfac;color:#fff}.day{background:#fff2cc}.night{background:#ded7ff}.rest{background:#d9ead3}</style></head><body><h3>Vardiya Takvimi - ${groupLabel(Number(config.group))}</h3><table><thead><tr><th>Tarih</th><th>Gün</th><th>Gündüz</th><th>Gece</th><th>İstirahat</th><th>Benim Vardiyam</th></tr></thead><tbody>${rows}</tbody></table></body></html>`;
      const blob=new Blob(['\ufeff',html],{type:'application/vnd.ms-excel;charset=utf-8'}); const url=URL.createObjectURL(blob); const link=document.createElement('a'); link.href=url; link.download=`vardiya-takvimi-${el('shiftRangeStart').value}-${el('shiftRangeEnd').value}.xls`; document.body.appendChild(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
    }

    function showSetup() {
      const config=readConfig();
      if(config){el('shiftStartDate').value=config.start; el('shiftMyGroup').value=String(config.group); draftAssignments=config.assignments.map(item=>({...item}));} else {el('shiftStartDate').value=toKey(new Date()); el('shiftMyGroup').value='1'; draftAssignments=defaultAssignments.map(item=>({...item}));}
      el('shiftSetupMessage').textContent='Her gün gündüz, gece ve istirahat satırından görevli grubu seçin.'; el('shiftSetupMessage').style.color='';
      el('shiftSetupPanel').hidden=false; el('shiftCalendarPanel').hidden=true; renderTemplate();
    }

    el('shiftTemplateGrid').addEventListener('change',event=>{
      const select=event.target.closest('[data-shift-role-select]'); if(!select)return;
      const index=Number(select.dataset.shiftRoleSelect), role=select.dataset.shiftRole, newGroup=Number(select.value), previousGroup=draftAssignments[index][role];
      const otherRole=['day','night','rest'].find(item=>item!==role && draftAssignments[index][item]===newGroup);
      draftAssignments[index][role]=newGroup; if(otherRole) draftAssignments[index][otherRole]=previousGroup;
      renderTemplate();
    });
    el('shiftStartDate').addEventListener('change',renderTemplate);
    el('shiftSaveBtn').addEventListener('click',()=>{
      if(!el('shiftStartDate').value)return;
      const valid=draftAssignments.every(item=>new Set([item.day,item.night,item.rest]).size===3);
      if(!valid){el('shiftSetupMessage').textContent='Her gün 1, 2 ve 3. gruplar farklı görevlere seçilmelidir.';el('shiftSetupMessage').style.color='#ef4f5f';return;}
      writeConfig({start:el('shiftStartDate').value,group:Number(el('shiftMyGroup').value),assignments:draftAssignments.map(item=>({...item}))});viewDate=new Date(new Date().getFullYear(),new Date().getMonth(),1);renderCalendar();
    });
    el('shiftPrevMonth').addEventListener('click',()=>{viewDate=new Date(viewDate.getFullYear(),viewDate.getMonth()-1,1);renderCalendar();});
    el('shiftNextMonth').addEventListener('click',()=>{viewDate=new Date(viewDate.getFullYear(),viewDate.getMonth()+1,1);renderCalendar();});
    el('shiftTodayBtn').addEventListener('click',()=>{const now=new Date();viewDate=new Date(now.getFullYear(),now.getMonth(),1);renderCalendar();});
    el('shiftTemporaryToggle').addEventListener('click',()=>{const panel=el('shiftTemporaryPanel');panel.hidden=!panel.hidden;if(!panel.hidden)el('shiftTemporaryStart').focus();});
    el('shiftTemporaryCalculate').addEventListener('click',()=>{
      const startValue=el('shiftTemporaryStart').value, days=Number(el('shiftTemporaryDays').value);
      if(!startValue || !Number.isInteger(days) || days<1 || days>3650){el('shiftTemporaryResult').innerHTML='<strong>Bilgileri kontrol edin</strong><span>Başlangıç tarihi ve 1–3650 arasında gün sayısı girin.</span>';return;}
      const data={start:startValue,days}; writeTemporary(data); const end=addDays(fromKey(startValue),days-1); viewDate=new Date(end.getFullYear(),end.getMonth(),1); renderCalendar(); el('shiftTemporaryPanel').hidden=false;
    });
    el('shiftTemporaryClear').addEventListener('click',()=>{try{localStorage.removeItem(temporaryStorageKey);}catch{} el('shiftTemporaryStart').value='';el('shiftTemporaryDays').value='60';renderTemporaryResult();renderCalendar();el('shiftTemporaryPanel').hidden=false;});
    el('shiftEditBtn').addEventListener('click',showSetup);
    el('shiftGenerateReport').addEventListener('click',generateReport);
    el('shiftExportExcel').addEventListener('click',exportReportToExcel);
    el('shiftRangeStart').addEventListener('change',()=>{lastReportRows=[];el('shiftExportExcel').disabled=true;});
    el('shiftRangeEnd').addEventListener('change',()=>{lastReportRows=[];el('shiftExportExcel').disabled=true;});
    window.openShiftCalendar=()=>{
      const search=document.getElementById('superSearch');
      if(search && search.value){search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));}
      document.querySelector('.tabs .tab-button[data-tab="personel"]')?.click();
      document.querySelector('#personel [data-personel-tab="personel-vardiya"]')?.click();
      setTimeout(()=>document.getElementById('personel-vardiya')?.scrollIntoView({behavior:'smooth',block:'start'}),80);
    };
    const savedTemporary=readTemporary();
    el('shiftTemporaryStart').value=savedTemporary?.start||toKey(new Date());
    el('shiftTemporaryDays').value=String(savedTemporary?.days||60);
    if(savedTemporary){el('shiftTemporaryPanel').hidden=false;renderTemporaryResult();}
    if(readConfig()) renderCalendar(); else showSetup();
  })();
  

// ===================== ORIJINAL SCRIPT 8 =====================

  (()=>{
    const modal=document.getElementById('musicCenterModal');
    const frame=document.getElementById('musicCenterFrame');
    const musicCenterDocument='PCFkb2N0eXBlIGh0bWw+CjxodG1sIGxhbmc9InRyIj4KPGhlYWQ+CjxtZXRhIGNoYXJzZXQ9InV0Zi04Ij4KPG1ldGEgbmFtZT0idmlld3BvcnQiIGNvbnRlbnQ9IndpZHRoPWRldmljZS13aWR0aCxpbml0aWFsLXNjYWxlPTEiPgo8dGl0bGU+TcO8emlrIE1lcmtlemkg4oCiIEF1ZGl1cyBUZXN0PC90aXRsZT4KPHN0eWxlPgo6cm9vdHtjb2xvci1zY2hlbWU6ZGFyazstLWJnOiMwNzEwMTY7LS1wYW5lbDojMTAxYzI1Oy0tY2FyZDojMTUyMzJlOy0tbGluZTojMjk0MDRlOy0tdGV4dDojZWVmOGZiOy0tbXV0ZWQ6IzhlYTZiMjstLWE6IzAwZWFkMDstLWI6I2E5NzBmZjstLWRhbmdlcjojZmY2NjgyfSp7Ym94LXNpemluZzpib3JkZXItYm94fWJvZHl7bWFyZ2luOjA7bWluLWhlaWdodDoxMDB2aDtmb250OjE0cHgvMS40NSBJbnRlcixTZWdvZSBVSSxBcmlhbCxzYW5zLXNlcmlmO2NvbG9yOnZhcigtLXRleHQpO2JhY2tncm91bmQ6cmFkaWFsLWdyYWRpZW50KGNpcmNsZSBhdCAxNSUgMTAlLCMwNzNhM2EgMCx0cmFuc3BhcmVudCAyNyUpLHJhZGlhbC1ncmFkaWVudChjaXJjbGUgYXQgODglIDQlLCMzMjFjNTkgMCx0cmFuc3BhcmVudCAyNSUpLHZhcigtLWJnKX1idXR0b24saW5wdXR7Zm9udDppbmhlcml0fS5hcHB7d2lkdGg6bWluKDE1MDBweCxjYWxjKDEwMCUgLSAzMHB4KSk7bWFyZ2luOmF1dG87cGFkZGluZzoyNnB4IDAgMTI1cHh9Lmhlcm97ZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgYXV0bztnYXA6MjBweDthbGlnbi1pdGVtczpjZW50ZXI7cGFkZGluZzoyNHB4O2JvcmRlcjoxcHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czoyNXB4O2JhY2tncm91bmQ6bGluZWFyLWdyYWRpZW50KDEzNWRlZywjMTAyODMzZGQsIzE1MTUyN2RkKTtib3gtc2hhZG93OjAgMjVweCA4MHB4ICMwMDA3fS5leWVicm93e2NvbG9yOnZhcigtLWEpO2ZvbnQtc2l6ZToxMXB4O2ZvbnQtd2VpZ2h0OjkwMDtsZXR0ZXItc3BhY2luZzouMThlbX0uaGVybyBoMXttYXJnaW46NnB4IDAgNXB4O2ZvbnQtc2l6ZTpjbGFtcCgyN3B4LDR2dyw1MHB4KTtsZXR0ZXItc3BhY2luZzotLjA0ZW19Lmhlcm8gcHttYXJnaW46MDtjb2xvcjp2YXIoLS1tdXRlZCl9LmJhZGdle3BhZGRpbmc6MTJweCAxNnB4O2JvcmRlcjoxcHggc29saWQgIzAwZWFkMDU1O2JvcmRlci1yYWRpdXM6OTk5cHg7Y29sb3I6dmFyKC0tYSk7YmFja2dyb3VuZDojMDBlYWQwMTA7Zm9udC13ZWlnaHQ6ODAwfS5zZWFyY2h7ZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgYXV0bztnYXA6MTBweDttYXJnaW46MjJweCAwfS5zZWFyY2ggaW5wdXR7aGVpZ2h0OjU1cHg7cGFkZGluZzowIDIwcHg7Ym9yZGVyOjFweCBzb2xpZCB2YXIoLS1saW5lKTtib3JkZXItcmFkaXVzOjE2cHg7b3V0bGluZTpub25lO2NvbG9yOnZhcigtLXRleHQpO2JhY2tncm91bmQ6IzBjMTcxZn0uc2VhcmNoIGlucHV0OmZvY3Vze2JvcmRlci1jb2xvcjp2YXIoLS1hKTtib3gtc2hhZG93OjAgMCAwIDRweCAjMDBlYWQwMTV9LmJ0bntib3JkZXI6MXB4IHNvbGlkIHZhcigtLWxpbmUpO2JvcmRlci1yYWRpdXM6MTRweDtwYWRkaW5nOjAgMThweDtjb2xvcjp2YXIoLS10ZXh0KTtiYWNrZ3JvdW5kOnZhcigtLWNhcmQpO2N1cnNvcjpwb2ludGVyO2ZvbnQtd2VpZ2h0OjgwMH0uYnRuLnByaW1hcnl7Ym9yZGVyOjA7Y29sb3I6IzAwMjkyMztiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxMzVkZWcsdmFyKC0tYSksIzVmZjBjMil9LmNoaXBze2Rpc3BsYXk6ZmxleDtnYXA6OHB4O292ZXJmbG93OmF1dG87cGFkZGluZy1ib3R0b206NXB4fS5jaGlwe3doaXRlLXNwYWNlOm5vd3JhcDtwYWRkaW5nOjlweCAxM3B4O2JvcmRlcjoxcHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czo5OTlweDtjb2xvcjp2YXIoLS1tdXRlZCk7YmFja2dyb3VuZDojMGMxNzFmO2N1cnNvcjpwb2ludGVyfS5jaGlwLmFjdGl2ZSwuY2hpcDpob3Zlcntjb2xvcjojMDAxZTFhO2JvcmRlci1jb2xvcjp2YXIoLS1hKTtiYWNrZ3JvdW5kOnZhcigtLWEpfS5zZWN0aW9uLWhlYWR7ZGlzcGxheTpmbGV4O2p1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuO2FsaWduLWl0ZW1zOmVuZDtnYXA6MTVweDttYXJnaW46MjZweCAycHggMTNweH0uc2VjdGlvbi1oZWFkIGgye21hcmdpbjowO2ZvbnQtc2l6ZToyMXB4fS5zZWN0aW9uLWhlYWQgc3Bhbntjb2xvcjp2YXIoLS1tdXRlZCk7Zm9udC1zaXplOjExcHh9LmdyaWR7ZGlzcGxheTpncmlkO2dyaWQtdGVtcGxhdGUtY29sdW1uczpyZXBlYXQoYXV0by1maWxsLG1pbm1heCgyMjBweCwxZnIpKTtnYXA6MTNweH0uY2FyZHtwb3NpdGlvbjpyZWxhdGl2ZTttaW4td2lkdGg6MDtwYWRkaW5nOjEycHg7Ym9yZGVyOjFweCBzb2xpZCB2YXIoLS1saW5lKTtib3JkZXItcmFkaXVzOjE4cHg7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTQ1ZGVnLHZhcigtLWNhcmQpLCMwZTE5MjEpO3RyYW5zaXRpb246LjJzfS5jYXJkOmhvdmVye3RyYW5zZm9ybTp0cmFuc2xhdGVZKC0zcHgpO2JvcmRlci1jb2xvcjojMDBlYWQwNjY7Ym94LXNoYWRvdzowIDE1cHggMzVweCAjMDAwNX0uY292ZXJ7cG9zaXRpb246cmVsYXRpdmU7YXNwZWN0LXJhdGlvOjE7Ym9yZGVyLXJhZGl1czoxM3B4O292ZXJmbG93OmhpZGRlbjtiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxMzVkZWcsIzEzNDg0OSwjNGIyODcwKX0uY292ZXIgaW1ne3dpZHRoOjEwMCU7aGVpZ2h0OjEwMCU7b2JqZWN0LWZpdDpjb3Zlcn0ucGxheXtwb3NpdGlvbjphYnNvbHV0ZTtyaWdodDoxMHB4O2JvdHRvbToxMHB4O3dpZHRoOjQ4cHg7aGVpZ2h0OjQ4cHg7Ym9yZGVyOjA7Ym9yZGVyLXJhZGl1czo1MCU7Y29sb3I6IzAwMjQxZjtiYWNrZ3JvdW5kOnZhcigtLWEpO2JveC1zaGFkb3c6MCA4cHggMjVweCAjMDBlYWQwNjY7Y3Vyc29yOnBvaW50ZXI7Zm9udC1zaXplOjE5cHh9LmZhdntwb3NpdGlvbjphYnNvbHV0ZTtyaWdodDoxOHB4O3RvcDoxOHB4O3otaW5kZXg6Mjt3aWR0aDozNXB4O2hlaWdodDozNXB4O2JvcmRlcjoxcHggc29saWQgI2ZmZmZmZjI1O2JvcmRlci1yYWRpdXM6NTAlO2NvbG9yOndoaXRlO2JhY2tncm91bmQ6IzA2MTAxN2JiO2N1cnNvcjpwb2ludGVyO2ZvbnQtc2l6ZToxOHB4fS5mYXYub257Y29sb3I6I2ZmYzk0ZH0ubWV0YXtwYWRkaW5nOjExcHggM3B4IDNweH0udGl0bGV7b3ZlcmZsb3c6aGlkZGVuO3RleHQtb3ZlcmZsb3c6ZWxsaXBzaXM7d2hpdGUtc3BhY2U6bm93cmFwO2ZvbnQtd2VpZ2h0Ojg1MH0uYXJ0aXN0e292ZXJmbG93OmhpZGRlbjt0ZXh0LW92ZXJmbG93OmVsbGlwc2lzO3doaXRlLXNwYWNlOm5vd3JhcDttYXJnaW4tdG9wOjNweDtjb2xvcjp2YXIoLS1tdXRlZCk7Zm9udC1zaXplOjEycHh9Lm1pbm9ye2Rpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjtnYXA6OHB4O21hcmdpbi10b3A6OHB4O2NvbG9yOiM2OTgyOGY7Zm9udC1zaXplOjEwcHh9LnN0YXRle2dyaWQtY29sdW1uOjEvLTE7cGFkZGluZzozNXB4O2JvcmRlcjoxcHggZGFzaGVkIHZhcigtLWxpbmUpO2JvcmRlci1yYWRpdXM6MThweDt0ZXh0LWFsaWduOmNlbnRlcjtjb2xvcjp2YXIoLS1tdXRlZCl9LnBsYXllcntwb3NpdGlvbjpmaXhlZDt6LWluZGV4OjIwO2xlZnQ6NTAlO2JvdHRvbToxNHB4O3RyYW5zZm9ybTp0cmFuc2xhdGVYKC01MCUpO2Rpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLWNvbHVtbnM6bWlubWF4KDE5MHB4LDFmcikgYXV0byBtaW5tYXgoMTcwcHgsMWZyKTthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjE2cHg7d2lkdGg6bWluKDEwMDBweCxjYWxjKDEwMCUgLSAyNHB4KSk7cGFkZGluZzoxMnB4IDE2cHg7Ym9yZGVyOjFweCBzb2xpZCAjM2I1MzYyO2JvcmRlci1yYWRpdXM6MjBweDtiYWNrZ3JvdW5kOiMwYzE3MWZmMjtib3gtc2hhZG93OjAgMjBweCA2MHB4ICMwMDBiO2JhY2tkcm9wLWZpbHRlcjpibHVyKDE4cHgpfS5ub3d7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjttaW4td2lkdGg6MDtnYXA6MTFweH0ubm93IGltZ3t3aWR0aDo0OHB4O2hlaWdodDo0OHB4O2JvcmRlci1yYWRpdXM6MTFweDtvYmplY3QtZml0OmNvdmVyO2JhY2tncm91bmQ6IzE2MzMzYX0ubm93IGRpdnttaW4td2lkdGg6MH0ubm93IHN0cm9uZywubm93IHNwYW57ZGlzcGxheTpibG9jaztvdmVyZmxvdzpoaWRkZW47dGV4dC1vdmVyZmxvdzplbGxpcHNpczt3aGl0ZS1zcGFjZTpub3dyYXB9Lm5vdyBzcGFue2NvbG9yOnZhcigtLW11dGVkKTtmb250LXNpemU6MTFweH0uY29udHJvbHN7ZGlzcGxheTpmbGV4O2dhcDo4cHh9LmNvbnRyb2xzIGJ1dHRvbnt3aWR0aDo0M3B4O2hlaWdodDo0M3B4O2JvcmRlcjoxcHggc29saWQgdmFyKC0tbGluZSk7Ym9yZGVyLXJhZGl1czo1MCU7Y29sb3I6dmFyKC0tdGV4dCk7YmFja2dyb3VuZDp2YXIoLS1jYXJkKTtjdXJzb3I6cG9pbnRlcn0uY29udHJvbHMgLm1haW57Ym9yZGVyOjA7Y29sb3I6IzAwMjUxZjtiYWNrZ3JvdW5kOnZhcigtLWEpO2ZvbnQtc2l6ZToxOHB4fS52b2x1bWV7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6ZW5kO2dhcDo5cHg7Y29sb3I6dmFyKC0tbXV0ZWQpO2ZvbnQtc2l6ZToxMXB4fS52b2x1bWUgaW5wdXR7d2lkdGg6bWluKDE1MHB4LDEwMCUpO2FjY2VudC1jb2xvcjp2YXIoLS1hKX0ubm90aWNle2Rpc3BsYXk6bm9uZTttYXJnaW4tdG9wOjEycHg7cGFkZGluZzoxMnB4O2JvcmRlcjoxcHggc29saWQgI2ZmNjY4MjU1O2JvcmRlci1yYWRpdXM6MTNweDtjb2xvcjojZmZiM2MwO2JhY2tncm91bmQ6I2ZmNjY4MjEyfS5ub3RpY2Uuc2hvd3tkaXNwbGF5OmJsb2NrfUBtZWRpYShtYXgtd2lkdGg6NzAwcHgpey5oZXJve2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnJ9LmJhZGdle2p1c3RpZnktc2VsZjpzdGFydH0uZ3JpZHtncmlkLXRlbXBsYXRlLWNvbHVtbnM6cmVwZWF0KDIsbWlubWF4KDAsMWZyKSl9LnBsYXllcntncmlkLXRlbXBsYXRlLWNvbHVtbnM6MWZyIGF1dG99LnZvbHVtZXtkaXNwbGF5Om5vbmV9fUBtZWRpYShtYXgtd2lkdGg6NDMwcHgpey5hcHB7d2lkdGg6Y2FsYygxMDAlIC0gMThweCk7cGFkZGluZy10b3A6MTBweH0uaGVyb3twYWRkaW5nOjE4cHh9LnNlYXJjaHtncmlkLXRlbXBsYXRlLWNvbHVtbnM6MWZyfS5zZWFyY2ggLmJ0bntoZWlnaHQ6NDhweH0uZ3JpZHtncmlkLXRlbXBsYXRlLWNvbHVtbnM6MWZyIDFmcjtnYXA6OHB4fS5jYXJke3BhZGRpbmc6OHB4fS50aXRsZXtmb250LXNpemU6MTJweH0uYXJ0aXN0e2ZvbnQtc2l6ZToxMHB4fS5taW5vcntkaXNwbGF5Om5vbmV9fQpodG1sW2RhdGEtdGhlbWU9ImxpZ2h0Il17Y29sb3Itc2NoZW1lOmxpZ2h0Oy0tYmc6I2VhZjdmODstLXBhbmVsOiNmN2ZjZmQ7LS1jYXJkOiNmZmY7LS1saW5lOiNiYWQ3ZGQ7LS10ZXh0OiMxNzMwM2I7LS1tdXRlZDojNjA3Yzg4Oy0tYTojMDA5YjhkOy0tYjojNzY1MGM3Oy0tZGFuZ2VyOiNjYzM2NTR9aHRtbFtkYXRhLXRoZW1lPSJsaWdodCJdIGJvZHl7YmFja2dyb3VuZDpyYWRpYWwtZ3JhZGllbnQoY2lyY2xlIGF0IDE1JSAxMCUsI2I3ZWVlOCAwLHRyYW5zcGFyZW50IDI4JSkscmFkaWFsLWdyYWRpZW50KGNpcmNsZSBhdCA4OCUgNCUsI2RlZDBmNiAwLHRyYW5zcGFyZW50IDI1JSksdmFyKC0tYmcpfWh0bWxbZGF0YS10aGVtZT0ibGlnaHQiXSAuaGVyb3tiYWNrZ3JvdW5kOmxpbmVhci1ncmFkaWVudCgxMzVkZWcsI2ZmZmZmZmRkLCNmMmVkZmZkZCl9aHRtbFtkYXRhLXRoZW1lPSJsaWdodCJdIC5zZWFyY2ggaW5wdXQsaHRtbFtkYXRhLXRoZW1lPSJsaWdodCJdIC5jaGlwe2NvbG9yOnZhcigtLXRleHQpO2JhY2tncm91bmQ6I2ZmZn1odG1sW2RhdGEtdGhlbWU9ImxpZ2h0Il0gLmNhcmR7YmFja2dyb3VuZDpsaW5lYXItZ3JhZGllbnQoMTQ1ZGVnLCNmZmYsI2VkZjdmOCl9aHRtbFtkYXRhLXRoZW1lPSJsaWdodCJdIC5wbGF5ZXJ7YmFja2dyb3VuZDojZjhmZmZmZjI7Ym94LXNoYWRvdzowIDIwcHggNjBweCAjMzE1NzY2NDR9Ci5hcHB7cGFkZGluZy10b3A6MTJweH0uaGVyb3tncmlkLXRlbXBsYXRlLWNvbHVtbnM6MWZyIGF1dG87cGFkZGluZzoxM3B4IDE4cHg7Ym9yZGVyLXJhZGl1czoxN3B4fS5leWVicm93e2Rpc3BsYXk6bm9uZX0uaGVybyBoMXttYXJnaW46MCAwIDJweDtmb250LXNpemU6MjRweH0uaGVybyBwe2ZvbnQtc2l6ZToxMXB4fS5iYWRnZXtwYWRkaW5nOjhweCAxMnB4O2ZvbnQtc2l6ZToxMXB4fS5zZWFyY2h7bWFyZ2luOjExcHggMCA5cHh9LnNlYXJjaCBpbnB1dHtoZWlnaHQ6NDNweDtwYWRkaW5nOjAgMTVweDtib3JkZXItcmFkaXVzOjEycHh9LnNlYXJjaCAuYnRue3BhZGRpbmc6MCAxNnB4O2JvcmRlci1yYWRpdXM6MTJweH0uY2hpcHtwYWRkaW5nOjdweCAxMXB4O2ZvbnQtc2l6ZToxMnB4fS5zZWN0aW9uLWhlYWR7bWFyZ2luOjE0cHggMnB4IDlweH0uc2VjdGlvbi1oZWFkIGgye2ZvbnQtc2l6ZToxN3B4fS5ncmlke2dyaWQtdGVtcGxhdGUtY29sdW1uczpyZXBlYXQoYXV0by1maWxsLG1pbm1heCgxNzVweCwxZnIpKTtnYXA6MTBweH0uY2FyZHtwYWRkaW5nOjlweDtib3JkZXItcmFkaXVzOjE1cHh9LmNvdmVye2JvcmRlci1yYWRpdXM6MTFweH0ucGxheXt3aWR0aDo0MXB4O2hlaWdodDo0MXB4fS5tZXRhe3BhZGRpbmctdG9wOjhweH0ucGxheWVye3BhZGRpbmc6OXB4IDEzcHg7Ym9yZGVyLXJhZGl1czoxNnB4fS5ub3cgaW1ne3dpZHRoOjQycHg7aGVpZ2h0OjQycHh9QG1lZGlhKG1heC13aWR0aDo3MDBweCl7Lmhlcm97Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOjFmcn0uYmFkZ2V7cG9zaXRpb246YWJzb2x1dGU7cmlnaHQ6MjZweDt0b3A6MjNweH0uaGVybyBwe21heC13aWR0aDo2MiV9fUBtZWRpYShtYXgtd2lkdGg6NDMwcHgpey5iYWRnZXtwb3NpdGlvbjpzdGF0aWN9Lmhlcm8gcHttYXgtd2lkdGg6bm9uZX19LnlvdXR1YmUtY2hpcHtib3JkZXItY29sb3I6I2ZmM2I0ZjY2O2NvbG9yOiNmZjc4ODc7YmFja2dyb3VuZDojZmYyMzM4MTB9LnlvdXR1YmUtY2hpcDpob3Zlcntib3JkZXItY29sb3I6I2ZmMzM0Nztjb2xvcjojZmZmO2JhY2tncm91bmQ6I2ZmMzM0N30KPC9zdHlsZT4KPC9oZWFkPgo8Ym9keT4KPG1haW4gY2xhc3M9ImFwcCI+CiAgPGhlYWRlciBjbGFzcz0iaGVybyI+PGRpdj48ZGl2IGNsYXNzPSJleWVicm93Ij5Bw4dJSyBNw5xaxLBLIEtBVEFMT8SeVTwvZGl2PjxoMT5Nw7x6aWsgTWVya2V6aTwvaDE+PHA+UGFyw6dhIGFyYSwga2XFn2ZldCwgZmF2b3JpbmUgZWtsZSB2ZSBwYW5lbGRlbiBheXLEsWxtYWRhbiBkaW5sZS48L3A+PC9kaXY+PGRpdiBjbGFzcz0iYmFkZ2UiIGlkPSJjb25uZWN0aW9uQmFkZ2UiPuKXjyBCYcSfbGFudMSxIGtvbnRyb2wgZWRpbGl5b3I8L2Rpdj48L2hlYWRlcj4KICA8Zm9ybSBjbGFzcz0ic2VhcmNoIiBpZD0ic2VhcmNoRm9ybSI+PGlucHV0IGlkPSJzZWFyY2hJbnB1dCIgYXV0b2NvbXBsZXRlPSJvZmYiIHBsYWNlaG9sZGVyPSLFnmFya8SxLCBzYW5hdMOnxLEgdmV5YSB0w7xyIGFyYeKApiI+PGJ1dHRvbiBjbGFzcz0iYnRuIHByaW1hcnkiIHR5cGU9InN1Ym1pdCI+TcO8emlrIEFyYTwvYnV0dG9uPjwvZm9ybT4KICA8ZGl2IGNsYXNzPSJjaGlwcyI+PGJ1dHRvbiBjbGFzcz0iY2hpcCBhY3RpdmUiIGRhdGEtdmlldz0idHJlbmRpbmciPvCflKUgUG9ww7xsZXI8L2J1dHRvbj48YnV0dG9uIGNsYXNzPSJjaGlwIiBkYXRhLXByb2ZpbGU9ImRvZ2FuYWRhbmFsaTEiPvCfh7nwn4e3IFRSPC9idXR0b24+PGJ1dHRvbiBjbGFzcz0iY2hpcCIgZGF0YS1xdWVyeT0icG9wIj5Qb3A8L2J1dHRvbj48YnV0dG9uIGNsYXNzPSJjaGlwIiBkYXRhLXF1ZXJ5PSJlbGVjdHJvbmljIj5FbGVrdHJvbmlrPC9idXR0b24+PGJ1dHRvbiBjbGFzcz0iY2hpcCIgZGF0YS1xdWVyeT0iaGlwIGhvcCI+SGlwIEhvcDwvYnV0dG9uPjxidXR0b24gY2xhc3M9ImNoaXAiIGRhdGEtcXVlcnk9InJvY2siPlJvY2s8L2J1dHRvbj48YnV0dG9uIGNsYXNzPSJjaGlwIiBkYXRhLXZpZXc9ImZhdm9yaXRlcyI+4piFIEZhdm9yaWxlcmltPC9idXR0b24+PC9kaXY+CiAgPGRpdiBjbGFzcz0ibm90aWNlIiBpZD0ibm90aWNlIj48L2Rpdj4KICA8ZGl2IGNsYXNzPSJzZWN0aW9uLWhlYWQiPjxoMiBpZD0icmVzdWx0VGl0bGUiPlBvcMO8bGVyIE3DvHppa2xlcjwvaDI+PHNwYW4gaWQ9InJlc3VsdENvdW50Ij5Zw7xrbGVuaXlvcuKApjwvc3Bhbj48L2Rpdj4KICA8c2VjdGlvbiBjbGFzcz0iZ3JpZCIgaWQ9InRyYWNrR3JpZCI+PGRpdiBjbGFzcz0ic3RhdGUiPk3DvHppayBrYXRhbG/En3VuYSBiYcSfbGFuxLFsxLF5b3LigKY8L2Rpdj48L3NlY3Rpb24+CjwvbWFpbj4KPGFzaWRlIGNsYXNzPSJwbGF5ZXIiPgogIDxkaXYgY2xhc3M9Im5vdyI+PGltZyBpZD0ibm93Q292ZXIiIGFsdD0iIj48ZGl2PjxzdHJvbmcgaWQ9Im5vd1RpdGxlIj5CaXIgcGFyw6dhIHNlw6dpbjwvc3Ryb25nPjxzcGFuIGlkPSJub3dBcnRpc3QiPkF1ZGl1cyBhw6fEsWsgbcO8emlrIGthdGFsb8SfdTwvc3Bhbj48L2Rpdj48L2Rpdj4KICA8ZGl2IGNsYXNzPSJjb250cm9scyI+PGJ1dHRvbiBpZD0icHJldkJ0biIgdGl0bGU9IsOWbmNla2kiPuKXgDwvYnV0dG9uPjxidXR0b24gY2xhc3M9Im1haW4iIGlkPSJwbGF5QnRuIiB0aXRsZT0iT3luYXQgLyBkdXJha2xhdCI+4pa2PC9idXR0b24+PGJ1dHRvbiBpZD0ibmV4dEJ0biIgdGl0bGU9IlNvbnJha2kiPuKWtjwvYnV0dG9uPjwvZGl2PgogIDxsYWJlbCBjbGFzcz0idm9sdW1lIj5TZXMgPGlucHV0IGlkPSJ2b2x1bWUiIHR5cGU9InJhbmdlIiBtaW49IjAiIG1heD0iMSIgc3RlcD0iLjAxIiB2YWx1ZT0iLjY1Ij48L2xhYmVsPgo8L2FzaWRlPgo8YXVkaW8gaWQ9ImF1ZGlvIiBwcmVsb2FkPSJhdXRvIj48L2F1ZGlvPgo8c2NyaXB0PgooKCk9PnsKICBjb25zdCBBUEk9J2h0dHBzOi8vYXBpLmF1ZGl1cy5jby92MScsQVBQPSdHdW1ydWtIaXpsaUVyaXNpbVBhbmVsaSc7CiAgYWRkRXZlbnRMaXN0ZW5lcignbWVzc2FnZScsZXZlbnQ9PntpZihldmVudC5kYXRhPy50eXBlPT09J2d1bXJ1ay1wYW5lbC10aGVtZScpZG9jdW1lbnQuZG9jdW1lbnRFbGVtZW50LmRhdGFzZXQudGhlbWU9ZXZlbnQuZGF0YS50aGVtZT09PSdsaWdodCc/J2xpZ2h0JzonZGFyayd9KTsKICBjb25zdCAkPXM9PmRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IocyksIGdyaWQ9JCgnI3RyYWNrR3JpZCcpLCBub3RpY2U9JCgnI25vdGljZScpLCBhdWRpbz0kKCcjYXVkaW8nKTsKICBsZXQgdHJhY2tzPVtdLGN1cnJlbnQ9LTE7IGNvbnN0IGZhdm9yaXRlS2V5PSdndW1ydWtBdWRpdXNGYXZvcmlsZXJpVjEnOwogIGNvbnN0IGZhdm9yaXRlcz0oKT0+e3RyeXtyZXR1cm4gSlNPTi5wYXJzZShsb2NhbFN0b3JhZ2UuZ2V0SXRlbShmYXZvcml0ZUtleSl8fCdbXScpfWNhdGNoe3JldHVybltdfX07CiAgY29uc3Qgc2F2ZUZhdm9yaXRlcz12PT57dHJ5e2xvY2FsU3RvcmFnZS5zZXRJdGVtKGZhdm9yaXRlS2V5LEpTT04uc3RyaW5naWZ5KHYpKX1jYXRjaHt9fTsKICBjb25zdCBlc2M9dj0+U3RyaW5nKHY/PycnKS5yZXBsYWNlKC9bJjw+IiddL2csYz0+KHsnJic6JyZhbXA7JywnPCc6JyZsdDsnLCc+JzonJmd0OycsJyInOicmcXVvdDsnLCInIjonJiMzOTsnfVtjXSkpOwogIGNvbnN0IGR1cmF0aW9uPXM9PmAke01hdGguZmxvb3IoKHN8fDApLzYwKX06JHtTdHJpbmcoKHN8fDApJTYwKS5wYWRTdGFydCgyLCcwJyl9YDsKICBjb25zdCBhcnQ9dD0+dC5hcnR3b3JrPy5bJzQ4MHg0ODAnXXx8dC5hcnR3b3JrPy5fNDgweDQ4MHx8dC5hcnR3b3JrPy5bJzE1MHgxNTAnXXx8Jyc7CiAgYXN5bmMgZnVuY3Rpb24gcmVxdWVzdChwYXRoKXtjb25zdCByZXM9YXdhaXQgZmV0Y2goYCR7QVBJfSR7cGF0aH0ke3BhdGguaW5jbHVkZXMoJz8nKT8nJic6Jz8nfWFwcF9uYW1lPSR7QVBQfWApO2lmKCFyZXMub2spdGhyb3cgbmV3IEVycm9yKGBCYcSfbGFudMSxIGhhdGFzxLEgKCR7cmVzLnN0YXR1c30pYCk7cmV0dXJuIChhd2FpdCByZXMuanNvbigpKS5kYXRhfHxbXX0KICBmdW5jdGlvbiBzaG93RXJyb3IoZXJyb3Ipe25vdGljZS50ZXh0Q29udGVudD1gTcO8emlrIHNlcnZpc2luZSB1bGHFn8SxbGFtYWTEsTogJHtlcnJvci5tZXNzYWdlfS4gS3VydW0gYcSfxLEgQXVkaXVzIGJhxJ9sYW50xLFzxLFuxLEgZW5nZWxsaXlvciBvbGFiaWxpci5gO25vdGljZS5jbGFzc0xpc3QuYWRkKCdzaG93Jyk7JCgnI2Nvbm5lY3Rpb25CYWRnZScpLnRleHRDb250ZW50PSfil48gQmHEn2xhbnTEsSBrdXJ1bGFtYWTEsSc7JCgnI2Nvbm5lY3Rpb25CYWRnZScpLnN0eWxlLmNvbG9yPSd2YXIoLS1kYW5nZXIpJ30KICBmdW5jdGlvbiByZW5kZXIobGlzdCx0aXRsZSl7dHJhY2tzPWxpc3QuZmlsdGVyKHQ9PnQuaXNfc3RyZWFtYWJsZSE9PWZhbHNlJiZ0LmlzU3RyZWFtYWJsZSE9PWZhbHNlKTskKCcjcmVzdWx0VGl0bGUnKS50ZXh0Q29udGVudD10aXRsZTskKCcjcmVzdWx0Q291bnQnKS50ZXh0Q29udGVudD1gJHt0cmFja3MubGVuZ3RofSBwYXLDp2FgO2NvbnN0IGZhdj1mYXZvcml0ZXMoKTtncmlkLmlubmVySFRNTD10cmFja3MubGVuZ3RoP3RyYWNrcy5tYXAoKHQsaSk9PmA8YXJ0aWNsZSBjbGFzcz0iY2FyZCI+PGJ1dHRvbiBjbGFzcz0iZmF2ICR7ZmF2LmluY2x1ZGVzKHQuaWQpPydvbic6Jyd9IiBkYXRhLWZhdj0iJHtlc2ModC5pZCl9IiB0aXRsZT0iRmF2b3JpeWUgZWtsZSI+JHtmYXYuaW5jbHVkZXModC5pZCk/J+KYhSc6J+KYhid9PC9idXR0b24+PGRpdiBjbGFzcz0iY292ZXIiPiR7YXJ0KHQpP2A8aW1nIHNyYz0iJHtlc2MoYXJ0KHQpKX0iIGFsdD0iIiBsb2FkaW5nPSJsYXp5Ij5gOicnfTxidXR0b24gY2xhc3M9InBsYXkiIGRhdGEtcGxheT0iJHtpfSIgdGl0bGU9Ik95bmF0Ij7ilrY8L2J1dHRvbj48L2Rpdj48ZGl2IGNsYXNzPSJtZXRhIj48ZGl2IGNsYXNzPSJ0aXRsZSIgdGl0bGU9IiR7ZXNjKHQudGl0bGUpfSI+JHtlc2ModC50aXRsZSl9PC9kaXY+PGRpdiBjbGFzcz0iYXJ0aXN0Ij4ke2VzYyh0LnVzZXI/Lm5hbWV8fHQudXNlcj8uaGFuZGxlfHwnQmlsaW5tZXllbiBzYW5hdMOnxLEnKX08L2Rpdj48ZGl2IGNsYXNzPSJtaW5vciI+PHNwYW4+JHtlc2ModC5nZW5yZXx8J03DvHppaycpfTwvc3Bhbj48c3Bhbj4ke2R1cmF0aW9uKHQuZHVyYXRpb24pfTwvc3Bhbj48L2Rpdj48L2Rpdj48L2FydGljbGU+YCkuam9pbignJyk6JzxkaXYgY2xhc3M9InN0YXRlIj5CdSBiw7Zsw7xtZGUgaGVuw7x6IHBhcsOnYSBidWx1bmFtYWTEsS48L2Rpdj4nfQogIGFzeW5jIGZ1bmN0aW9uIHRyZW5kaW5nKCl7bG9hZGluZygpO3RyeXtyZW5kZXIoYXdhaXQgcmVxdWVzdCgnL3RyYWNrcy90cmVuZGluZz9saW1pdD00MCZ0aW1lPXdlZWsnKSwnUG9ww7xsZXIgTcO8emlrbGVyJyk7Y29ubmVjdGVkKCl9Y2F0Y2goZSl7c2hvd0Vycm9yKGUpO2dyaWQuaW5uZXJIVE1MPSc8ZGl2IGNsYXNzPSJzdGF0ZSI+QmHEn2xhbnTEsSBrdXJ1bGFtYWTEsS4gQcWfYcSfxLFkYWtpIGHDp8Sxa2xhbWF5xLEga29udHJvbCBlZGluLjwvZGl2Pid9fQogIGFzeW5jIGZ1bmN0aW9uIHNlYXJjaChxKXtpZighcS50cmltKCkpcmV0dXJuIHRyZW5kaW5nKCk7bG9hZGluZygpO3RyeXtyZW5kZXIoYXdhaXQgcmVxdWVzdChgL3RyYWNrcy9zZWFyY2g/cXVlcnk9JHtlbmNvZGVVUklDb21wb25lbnQocS50cmltKCkpfSZsaW1pdD01MCZzb3J0X21ldGhvZD1wb3B1bGFyYCksYOKAnCR7cS50cmltKCl94oCdIHNvbnXDp2xhcsSxYCk7Y29ubmVjdGVkKCl9Y2F0Y2goZSl7c2hvd0Vycm9yKGUpO2dyaWQuaW5uZXJIVE1MPSc8ZGl2IGNsYXNzPSJzdGF0ZSI+QXJhbWEgeWFwxLFsYW1hZMSxLjwvZGl2Pid9fQogIGFzeW5jIGZ1bmN0aW9uIHByb2ZpbGVUcmFja3MoaGFuZGxlKXtsb2FkaW5nKCk7dHJ5e2NvbnN0IGxpc3Q9YXdhaXQgcmVxdWVzdChgL3VzZXJzL2hhbmRsZS8ke2VuY29kZVVSSUNvbXBvbmVudChoYW5kbGUpfS90cmFja3M/bGltaXQ9MTAwYCk7aWYoIWxpc3QubGVuZ3RoKXRocm93IG5ldyBFcnJvcignUHJvZmlsZGUgcGFyw6dhIGJ1bHVuYW1hZMSxJyk7cmVuZGVyKGxpc3QsJ/Cfh7nwn4e3IFTDvHJraXllIE3DvHppaycpO2Nvbm5lY3RlZCgpfWNhdGNoKGUpeyQoJyNzZWFyY2hJbnB1dCcpLnZhbHVlPSd0dXJraXNoJztzZWFyY2goJ3R1cmtpc2gnKX19CiAgZnVuY3Rpb24gbG9hZGluZygpe2dyaWQuaW5uZXJIVE1MPSc8ZGl2IGNsYXNzPSJzdGF0ZSI+TcO8emlrbGVyIGdldGlyaWxpeW9y4oCmPC9kaXY+JzskKCcjcmVzdWx0Q291bnQnKS50ZXh0Q29udGVudD0nWcO8a2xlbml5b3LigKYnO25vdGljZS5jbGFzc0xpc3QucmVtb3ZlKCdzaG93Jyl9CiAgZnVuY3Rpb24gY29ubmVjdGVkKCl7JCgnI2Nvbm5lY3Rpb25CYWRnZScpLnRleHRDb250ZW50PSfil48gQXVkaXVzIGJhxJ9sYW50xLFzxLEgYWt0aWYnOyQoJyNjb25uZWN0aW9uQmFkZ2UnKS5zdHlsZS5jb2xvcj0ndmFyKC0tYSknfQogIGZ1bmN0aW9uIHBsYXkoaW5kZXgpe2lmKCF0cmFja3NbaW5kZXhdKXJldHVybjtjdXJyZW50PWluZGV4O2NvbnN0IHQ9dHJhY2tzW2luZGV4XSxhcnRpc3Q9dC51c2VyPy5uYW1lfHx0LnVzZXI/LmhhbmRsZXx8J0JpbGlubWV5ZW4gc2FuYXTDp8SxJzthdWRpby5zcmM9YCR7QVBJfS90cmFja3MvJHtlbmNvZGVVUklDb21wb25lbnQodC5pZCl9L3N0cmVhbT9hcHBfbmFtZT0ke0FQUH1gO2F1ZGlvLmxvYWQoKTskKCcjbm93VGl0bGUnKS50ZXh0Q29udGVudD10LnRpdGxlOyQoJyNub3dBcnRpc3QnKS5kYXRhc2V0LmFydGlzdD1hcnRpc3Q7JCgnI25vd0FydGlzdCcpLnRleHRDb250ZW50PWBZYXnEsW4gaGF6xLFybGFuxLF5b3LigKYgwrcgJHthcnRpc3R9YDskKCcjbm93Q292ZXInKS5zcmM9YXJ0KHQpOyQoJyNwbGF5QnRuJykudGV4dENvbnRlbnQ9J+KApic7YXVkaW8ucGxheSgpLmNhdGNoKGU9PnNob3dFcnJvcihlKSl9CiAgZnVuY3Rpb24gdG9nZ2xlRmF2b3JpdGUoaWQpe2xldCBmPWZhdm9yaXRlcygpO2Y9Zi5pbmNsdWRlcyhpZCk/Zi5maWx0ZXIoeD0+eCE9PWlkKTpbLi4uZixpZF07c2F2ZUZhdm9yaXRlcyhmKTtkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKGBbZGF0YS1mYXY9IiR7Q1NTLmVzY2FwZShpZCl9Il1gKS5mb3JFYWNoKGI9PntiLmNsYXNzTGlzdC50b2dnbGUoJ29uJyxmLmluY2x1ZGVzKGlkKSk7Yi50ZXh0Q29udGVudD1mLmluY2x1ZGVzKGlkKT8n4piFJzon4piGJ30pfQogIGdyaWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLGU9Pntjb25zdCBwPWUudGFyZ2V0LmNsb3Nlc3QoJ1tkYXRhLXBsYXldJyksZj1lLnRhcmdldC5jbG9zZXN0KCdbZGF0YS1mYXZdJyk7aWYocClwbGF5KE51bWJlcihwLmRhdGFzZXQucGxheSkpO2lmKGYpdG9nZ2xlRmF2b3JpdGUoZi5kYXRhc2V0LmZhdil9KTsKICAkKCcjc2VhcmNoRm9ybScpLmFkZEV2ZW50TGlzdGVuZXIoJ3N1Ym1pdCcsZT0+e2UucHJldmVudERlZmF1bHQoKTtzZWFyY2goJCgnI3NlYXJjaElucHV0JykudmFsdWUpfSk7CiAgZG9jdW1lbnQucXVlcnlTZWxlY3RvcignLmNoaXBzJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLGFzeW5jIGU9Pntjb25zdCBiPWUudGFyZ2V0LmNsb3Nlc3QoJy5jaGlwJyk7aWYoIWIpcmV0dXJuO2RvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJy5jaGlwJykuZm9yRWFjaCh4PT54LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScseD09PWIpKTtpZihiLmRhdGFzZXQucHJvZmlsZSl7JCgnI3NlYXJjaElucHV0JykudmFsdWU9Jyc7cHJvZmlsZVRyYWNrcyhiLmRhdGFzZXQucHJvZmlsZSl9ZWxzZSBpZihiLmRhdGFzZXQucXVlcnkpeyQoJyNzZWFyY2hJbnB1dCcpLnZhbHVlPWIuZGF0YXNldC5xdWVyeTtzZWFyY2goYi5kYXRhc2V0LnF1ZXJ5KX1lbHNlIGlmKGIuZGF0YXNldC52aWV3PT09J2Zhdm9yaXRlcycpe2NvbnN0IGlkcz1mYXZvcml0ZXMoKTtpZighaWRzLmxlbmd0aClyZXR1cm4gcmVuZGVyKFtdLCdGYXZvcmlsZXJpbScpO2xvYWRpbmcoKTt0cnl7cmVuZGVyKGF3YWl0IHJlcXVlc3QoYC90cmFja3M/aWQ9JHtpZHMubWFwKGVuY29kZVVSSUNvbXBvbmVudCkuam9pbignLCcpfWApLCdGYXZvcmlsZXJpbScpO2Nvbm5lY3RlZCgpfWNhdGNoKGVycil7c2hvd0Vycm9yKGVycil9fWVsc2UgdHJlbmRpbmcoKX0pOwogIGFkZEV2ZW50TGlzdGVuZXIoJ21lc3NhZ2UnLGV2ZW50PT57aWYoZXZlbnQuZGF0YT8udHlwZT09PSdndW1ydWstbXVzaWMtY29tbWFuZCcmJmV2ZW50LmRhdGEuY29tbWFuZD09PSdwYXVzZScpYXVkaW8ucGF1c2UoKX0pOwogICQoJyNwbGF5QnRuJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCgpPT57aWYoY3VycmVudDwwKXtpZih0cmFja3MubGVuZ3RoKXBsYXkoMCk7cmV0dXJufWF1ZGlvLnBhdXNlZD9hdWRpby5wbGF5KCk6YXVkaW8ucGF1c2UoKX0pOwogICQoJyNwcmV2QnRuJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCgpPT50cmFja3MubGVuZ3RoJiZwbGF5KChjdXJyZW50LTErdHJhY2tzLmxlbmd0aCkldHJhY2tzLmxlbmd0aCkpOyQoJyNuZXh0QnRuJykuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCgpPT50cmFja3MubGVuZ3RoJiZwbGF5KChjdXJyZW50KzEpJXRyYWNrcy5sZW5ndGgpKTthdWRpby5hZGRFdmVudExpc3RlbmVyKCdlbmRlZCcsKCk9PiQoJyNuZXh0QnRuJykuY2xpY2soKSk7YXVkaW8uYWRkRXZlbnRMaXN0ZW5lcigncGxheWluZycsKCk9PnskKCcjcGxheUJ0bicpLnRleHRDb250ZW50PSfihaEnOyQoJyNub3dBcnRpc3QnKS50ZXh0Q29udGVudD0kKCcjbm93QXJ0aXN0JykuZGF0YXNldC5hcnRpc3R8fCfDh2FsxLF5b3InO3BhcmVudC5wb3N0TWVzc2FnZSh7dHlwZTonZ3VtcnVrLWF1ZGl1cy1wbGF5aW5nJ30sJyonKX0pO2F1ZGlvLmFkZEV2ZW50TGlzdGVuZXIoJ3dhaXRpbmcnLCgpPT57JCgnI3BsYXlCdG4nKS50ZXh0Q29udGVudD0n4oCmJ30pO2F1ZGlvLmFkZEV2ZW50TGlzdGVuZXIoJ3BhdXNlJywoKT0+JCgnI3BsYXlCdG4nKS50ZXh0Q29udGVudD0n4pa2Jyk7JCgnI3ZvbHVtZScpLmFkZEV2ZW50TGlzdGVuZXIoJ2lucHV0JyxlPT5hdWRpby52b2x1bWU9TnVtYmVyKGUudGFyZ2V0LnZhbHVlKSk7YXVkaW8udm9sdW1lPS42NTt0cmVuZGluZygpOwp9KSgpOwo8L3NjcmlwdD4KPC9ib2R5Pgo8L2h0bWw+Cg==';
    const sendTheme=()=>frame?.contentWindow?.postMessage({type:'gumruk-panel-theme',theme:document.body.dataset.theme||'dark'},'*');
    window.openMusicCenter=()=>{
      if(!frame.srcdoc) frame.srcdoc=decodeURIComponent(escape(atob(musicCenterDocument)));
      modal.classList.add('active');
      document.body.classList.add('music-center-open');
      setTimeout(sendTheme,120);
    };
    window.closeMusicCenter=()=>{modal.classList.remove('active');document.body.classList.remove('music-center-open');};
    frame.addEventListener('load',sendTheme);
    modal.addEventListener('click',event=>{if(event.target===modal)closeMusicCenter();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('active'))closeMusicCenter();});
    new MutationObserver(sendTheme).observe(document.body,{attributes:true,attributeFilter:['data-theme']});
    addEventListener('message',event=>{if(event.data?.type==='gumruk-audius-playing')document.getElementById('turkishRadioPlayer')?.pause();});
  })();
  

// ===================== ORIJINAL SCRIPT 9 =====================

  (()=>{
    const modal=document.getElementById('maktu241Modal');
    const frame=document.getElementById('maktu241Frame');
    const source='pages/maktu_ceza_karari_tasarim_v5.html';
    window.openMaktu241=()=>{
      if(!frame.getAttribute('src')) frame.src=source;
      modal.classList.add('active');
      document.body.classList.add('maktu241-open');
      setTimeout(()=>modal.focus(),40);
    };
    window.closeMaktu241=()=>{
      modal.classList.remove('active');
      document.body.classList.remove('maktu241-open');
      document.getElementById('maktu241Toggle')?.focus();
    };
    modal.addEventListener('click',event=>{if(event.target===modal)closeMaktu241();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('active'))closeMaktu241();});
    frame.addEventListener('load',()=>{
      try{
        frame.contentWindow.addEventListener('keydown',event=>{
          if(event.key==='Escape'&&modal.classList.contains('active'))closeMaktu241();
        });
      }catch(e){}
    });
  })();
  

// ===================== ORIJINAL SCRIPT 10 =====================

(() => {
  const $ = id => document.getElementById(id);
  const format = value => new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 6 }).format(value);
  const localDateKey = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  const parseDate = value => value ? new Date(`${value}T00:00:00Z`) : null;
  const dateText = date => new Intl.DateTimeFormat('tr-TR', { day:'2-digit', month:'long', year:'numeric', timeZone:'UTC' }).format(date);

  const percentBase = $('toolPercentBase'), percentRate = $('toolPercentRate');
  const updatePercent = () => {
    const base = Number(percentBase.value), rate = Number(percentRate.value);
    $('toolPercentResult').textContent = percentBase.value !== '' && percentRate.value !== '' && Number.isFinite(base) && Number.isFinite(rate)
      ? `%${format(rate)} karşılığı ${format(base * rate / 100)} · Toplam ${format(base + base * rate / 100)}` : 'Tutar ve yüzde girin.';
  };
  percentBase.addEventListener('input', updatePercent); percentRate.addEventListener('input', updatePercent);

  const updateDates = () => {
    const start = parseDate($('toolDateStart').value), end = parseDate($('toolDateEnd').value);
    if (!start || !end) { $('toolDateResult').textContent = 'Başlangıç ve bitiş tarihini seçin.'; return; }
    const first = start <= end ? start : end, last = start <= end ? end : start;
    const elapsed = Math.round((last - first) / 86400000);
    let workdays = 0;
    for (let day = new Date(first); day <= last; day.setUTCDate(day.getUTCDate() + 1)) {
      const weekday = day.getUTCDay(); if (weekday !== 0 && weekday !== 6) workdays++;
    }
    $('toolDateResult').textContent = `Geçen süre: ${format(elapsed)} gün · İki tarih dâhil: ${format(elapsed + 1)} gün · Hafta içi: ${format(workdays)} gün`;
  };
  ['toolDateStart','toolDateEnd'].forEach(id => $(id).addEventListener('change', updateDates));
  const today = localDateKey(new Date());
  $('toolDateStart').value = today; $('toolDateEnd').value = today; $('toolDateBase').value = today; updateDates();
  const updateDateAdd = () => {
    const base = parseDate($('toolDateBase').value), days = Number($('toolDateDays').value);
    if (!base || $('toolDateDays').value === '' || !Number.isFinite(days)) { $('toolDateAddResult').textContent = 'Tarih ve gün sayısı girin.'; return; }
    const target = new Date(base); target.setUTCDate(target.getUTCDate() + Math.trunc(days));
    $('toolDateAddResult').textContent = `${Math.trunc(days)} takvim günü sonrası: ${dateText(target)}`;
  };
  $('toolDateBase').addEventListener('change', updateDateAdd); $('toolDateDays').addEventListener('input', updateDateAdd); updateDateAdd();

  const units = {
    mass: { kg:1, g:.001, ton:1000, lb:.45359237 },
    length: { m:1, mm:.001, cm:.01, km:1000, ft:.3048 },
    volume: { l:1, ml:.001, m3:1000, gal:3.785411784 }
  };
  const unitNames = { kg:'kg',g:'g',ton:'ton',lb:'lb',m:'m',mm:'mm',cm:'cm',km:'km',ft:'ft',l:'L',ml:'mL',m3:'m³',gal:'US gal' };
  const updateUnitOptions = () => {
    const items = Object.keys(units[$('toolUnitType').value]);
    for (const id of ['toolUnitFrom','toolUnitTo']) {
      const select = $(id), previous = select.value;
      select.replaceChildren(...items.map(unit => { const option = document.createElement('option'); option.value = unit; option.textContent = unitNames[unit]; return option; }));
      if (items.includes(previous)) select.value = previous;
    }
    if ($('toolUnitType').value === 'mass') $('toolUnitTo').value = 'ton';
    if ($('toolUnitType').value === 'length') $('toolUnitTo').value = 'cm';
    if ($('toolUnitType').value === 'volume') $('toolUnitTo').value = 'ml';
    updateUnit();
  };
  function updateUnit() {
    const value = Number($('toolUnitValue').value), from = $('toolUnitFrom').value, to = $('toolUnitTo').value;
    $('toolUnitResult').textContent = $('toolUnitValue').value === '' || !Number.isFinite(value) ? 'Değer girin.' : `${format(value)} ${unitNames[from]} = ${format(value * units[$('toolUnitType').value][from] / units[$('toolUnitType').value][to])} ${unitNames[to]}`;
  }
  $('toolUnitType').addEventListener('change', updateUnitOptions); $('toolUnitValue').addEventListener('input', updateUnit);
  $('toolUnitFrom').addEventListener('change', updateUnit); $('toolUnitTo').addEventListener('change', updateUnit); updateUnitOptions();

  const textInput = $('toolTextInput');
  const updateTextCount = () => {
    const text = textInput.value, lines = text ? text.split(/\r?\n/).length : 0, words = text.trim() ? text.trim().split(/\s+/u).length : 0;
    $('toolTextCount').textContent = `${format(text.length)} karakter · ${format(words)} kelime · ${format(lines)} satır`;
  };
  textInput.addEventListener('input', updateTextCount);
  async function copyText(value, status) {
    try { await navigator.clipboard.writeText(value); status.textContent = 'Panoya kopyalandı.'; }
    catch { status.textContent = 'Tarayıcı pano izni vermedi; metni seçip kopyalayabilirsiniz.'; }
  }
  document.querySelectorAll('[data-text-action]').forEach(button => button.addEventListener('click', async () => {
    const action = button.dataset.textAction, status = $('toolTextStatus');
    if (action === 'copy') { await copyText(textInput.value, status); return; }
    if (action === 'trim') textInput.value = textInput.value.split(/\r?\n/).map(line => line.replace(/\s+/gu,' ').trim()).join('\n').trim();
    if (action === 'unique') { const seen = new Set(); textInput.value = textInput.value.split(/\r?\n/).map(line => line.trim()).filter(line => { const key = line.toLocaleLowerCase('tr-TR'); if (!line || seen.has(key)) return false; seen.add(key); return true; }).join('\n'); }
    if (action === 'upper') textInput.value = textInput.value.toLocaleUpperCase('tr-TR');
    updateTextCount(); status.textContent = 'Metin güncellendi.';
  }));

  const jsonInput = $('toolJsonInput'), jsonStatus = $('toolJsonStatus');
  const transformJson = compact => {
    try { const value = JSON.parse(jsonInput.value); jsonInput.value = JSON.stringify(value, null, compact ? 0 : 2); jsonStatus.textContent = compact ? 'JSON sıkıştırıldı.' : 'JSON biçimlendirildi.'; }
    catch (error) { jsonStatus.textContent = `JSON okunamadı: ${error.message}`; }
  };
  $('toolJsonFormat').addEventListener('click', () => transformJson(false)); $('toolJsonMinify').addEventListener('click', () => transformJson(true));
  $('toolJsonCopy').addEventListener('click', () => copyText(jsonInput.value, jsonStatus));

  const storageKey = 'gumrukToolChecklistV1';
  const readChecks = () => { try { const value = JSON.parse(localStorage.getItem(storageKey) || '[]'); return Array.isArray(value) ? value.filter(item => item && typeof item.text === 'string').slice(0,200) : []; } catch { return []; } };
  let checks = readChecks();
  const saveChecks = () => { try { localStorage.setItem(storageKey, JSON.stringify(checks)); $('toolCheckStatus').textContent = 'Kaydedildi · yalnızca bu tarayıcıda saklanır.'; } catch { $('toolCheckStatus').textContent = 'Tarayıcı saklama alanına yazılamadı.'; } };
  const renderChecks = () => {
    const list = $('toolCheckList'); list.replaceChildren();
    if (!checks.length) { const empty = document.createElement('li'); empty.className = 'tool-text-count'; empty.textContent = 'Henüz madde eklenmedi.'; list.appendChild(empty); return; }
    checks.forEach((item, index) => {
      const row = document.createElement('li'); row.className = `tool-check-item${item.done ? ' done' : ''}`;
      const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = !!item.done; checkbox.setAttribute('aria-label', `${item.text} tamamlandı`);
      checkbox.addEventListener('change', () => { checks[index].done = checkbox.checked; saveChecks(); renderChecks(); });
      const label = document.createElement('span'); label.textContent = item.text;
      const remove = document.createElement('button'); remove.type = 'button'; remove.textContent = '×'; remove.title = 'Maddeyi sil'; remove.setAttribute('aria-label','Maddeyi sil');
      remove.addEventListener('click', () => { checks.splice(index,1); saveChecks(); renderChecks(); }); row.append(checkbox,label,remove); list.appendChild(row);
    });
  };
  $('toolCheckForm').addEventListener('submit', event => { event.preventDefault(); const input = $('toolCheckInput'), text = input.value.trim(); if (!text) return; checks.push({ text, done:false }); checks = checks.slice(-200); input.value = ''; saveChecks(); renderChecks(); input.focus(); });
  $('toolClearChecks').addEventListener('click', () => { checks = checks.filter(item => !item.done); saveChecks(); renderChecks(); }); renderChecks();

  $('toolOpenNotes').addEventListener('click', () => { if (typeof window.toggleNotes === 'function') window.toggleNotes(); });
  $('toolOpenPdf').addEventListener('click', () => { if (typeof window.togglePdfPanel === 'function') { const panel = $('pdfPanel'); if (panel && getComputedStyle(panel).display === 'none') window.togglePdfPanel(); } });
})();


// ===================== ORIJINAL SCRIPT 11 =====================

(() => {
  const $ = id => document.getElementById(id);
  const jobKey = 'gumrukIsTakipV1';
  const statuses = ['Bekliyor','Devam ediyor','Tamamlandı'];
  const dateKey = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
  const newId = () => (globalThis.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const readJobs = () => {
    try {
      const data = JSON.parse(localStorage.getItem(jobKey) || '[]');
      return Array.isArray(data) ? data.filter(job => job && typeof job.id === 'string' && typeof job.ref === 'string' && typeof job.title === 'string' && statuses.includes(job.status)).slice(0,300) : [];
    } catch { return []; }
  };
  let jobs = readJobs();
  const saveJobs = () => {
    try { localStorage.setItem(jobKey, JSON.stringify(jobs)); $('workTrackerMessage').textContent = 'Kaydedildi · yalnızca bu tarayıcıda saklanır.'; }
    catch { $('workTrackerMessage').textContent = 'Tarayıcı saklama alanına yazılamadı.'; }
  };
  const isOverdue = job => !!job.due && job.due < dateKey(new Date()) && job.status !== 'Tamamlandı';
  const filteredJobs = () => {
    const query = $('workTrackerSearch').value.trim().toLocaleLowerCase('tr-TR'), filter = $('workTrackerFilter').value;
    return jobs.filter(job => {
      const matchesQuery = !query || `${job.ref} ${job.title}`.toLocaleLowerCase('tr-TR').includes(query);
      const matchesFilter = filter === 'all' || (filter === 'done' ? job.status === 'Tamamlandı' : job.status !== 'Tamamlandı');
      return matchesQuery && matchesFilter;
    }).sort((a,b) => (a.status === 'Tamamlandı') - (b.status === 'Tamamlandı') || (a.due || '9999-12-31').localeCompare(b.due || '9999-12-31'));
  };
  const renderJobs = () => {
    const list = $('workTrackerList'), rows = filteredJobs(); list.replaceChildren();
    $('workTrackerCount').textContent = String(jobs.length);
    if (!rows.length) {
      const empty = document.createElement('div'); empty.className = 'tracker-empty';
      empty.textContent = jobs.length ? 'Bu aramayla eşleşen iş bulunamadı.' : 'Henüz iş eklenmedi. İlk işini soldaki formdan ekleyebilirsin.';
      list.appendChild(empty); return;
    }
    rows.forEach(job => {
      const row = document.createElement('article'); row.className = `tracker-item${isOverdue(job) ? ' overdue' : ''}`;
      const main = document.createElement('div'); main.className = 'tracker-item-main';
      const ref = document.createElement('div'); ref.className = 'tracker-item-ref'; ref.textContent = job.ref;
      const title = document.createElement('div'); title.className = 'tracker-item-title'; title.textContent = job.title;
      const meta = document.createElement('div'); meta.className = 'tracker-item-meta';
      const due = document.createElement('span'); due.textContent = job.due ? `Son tarih: ${job.due}` : 'Son tarih yok'; meta.appendChild(due);
      if (isOverdue(job)) { const late = document.createElement('span'); late.className = 'overdue-label'; late.textContent = 'Süresi geçti'; meta.appendChild(late); }
      main.append(ref,title,meta);
      const actions = document.createElement('div'); actions.className = 'tracker-item-actions';
      const select = document.createElement('select'); select.setAttribute('aria-label', `${job.ref} iş durumu`);
      statuses.forEach(status => { const option = document.createElement('option'); option.value = status; option.textContent = status; select.appendChild(option); }); select.value = job.status;
      select.addEventListener('change', () => { const target = jobs.find(item => item.id === job.id); if (target) target.status = select.value; saveJobs(); renderJobs(); });
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'tracker-delete'; remove.textContent = '×'; remove.title = 'İşi sil'; remove.setAttribute('aria-label', `${job.ref} işini sil`);
      remove.addEventListener('click', () => { jobs = jobs.filter(item => item.id !== job.id); saveJobs(); renderJobs(); });
      actions.append(select,remove); row.append(main,actions); list.appendChild(row);
    });
  };
  $('workTrackerForm').addEventListener('submit', event => {
    event.preventDefault();
    const ref = $('workTrackerRef').value.trim(), title = $('workTrackerTitle').value.trim();
    if (!ref || !title) return;
    jobs.unshift({id:newId(),ref:ref.slice(0,60),title:title.slice(0,160),due:$('workTrackerDue').value,status:$('workTrackerStatus').value,createdAt:new Date().toISOString()});
    jobs = jobs.slice(0,300); saveJobs(); renderJobs(); event.currentTarget.reset(); $('workTrackerRef').focus();
  });
  $('workTrackerSearch').addEventListener('input', renderJobs); $('workTrackerFilter').addEventListener('change', renderJobs);
  $('workTrackerCsv').addEventListener('click', () => {
    if (!jobs.length) { $('workTrackerMessage').textContent = 'İndirilecek iş kaydı yok.'; return; }
    const quote = value => `"${String(value ?? '').replace(/"/g,'""')}"`;
    const lines = [['Referans','Yapılacak iş','Son tarih','Durum'], ...jobs.map(job => [job.ref,job.title,job.due,job.status])].map(row => row.map(quote).join(';')).join('\r\n');
    const blob = new Blob(['\ufeff',lines], {type:'text/csv;charset=utf-8'}), url = URL.createObjectURL(blob), link = document.createElement('a');
    link.href = url; link.download = `gumruk-is-takip-${dateKey(new Date())}.csv`; link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
    $('workTrackerMessage').textContent = 'İş listesi CSV olarak indirildi.';
  });
  renderJobs();

  const backupKeys = ['gumrukFavs','gumrukNotes','gumrukNotlari','bistFavorites','gumrukVardiyaTakvimiV2','gumrukVardiyaTakvimiV1','gumrukGeciciGorevV1','gumrukToolChecklistV1',jobKey];
  const parseJson = (value,key) => { try { return JSON.parse(value); } catch { throw new Error(`${key} verisi okunamadı.`); } };
  const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
  const cleanArrayOfStrings = (raw,key,pattern,max) => {
    const array = parseJson(raw,key); if (!Array.isArray(array)) throw new Error(`${key} biçimi geçersiz.`);
    return [...new Set(array.filter(value => typeof value === 'string' && pattern.test(value)))].slice(0,max);
  };
  const cleanBackupValue = (key,raw) => {
    if (typeof raw !== 'string') throw new Error(`${key} yedek değeri geçersiz.`);
    if (key === 'gumrukNotes' || key === 'gumrukNotlari') { if (raw.length > 200000) throw new Error('Not yedeği çok büyük.'); return raw; }
    if (key === 'gumrukFavs') return JSON.stringify(cleanArrayOfStrings(raw,key,/^card-\d+$/,500));
    if (key === 'bistFavorites') return JSON.stringify(cleanArrayOfStrings(raw,key,/^[A-Z0-9.]{1,12}$/,20));
    if (key === 'gumrukToolChecklistV1') {
      const value = parseJson(raw,key); if (!Array.isArray(value)) throw new Error('Kontrol listesi biçimi geçersiz.');
      return JSON.stringify(value.filter(item => item && typeof item.text === 'string').slice(-200).map(item => ({text:item.text.slice(0,180),done:!!item.done})));
    }
    if (key === jobKey) {
      const value = parseJson(raw,key); if (!Array.isArray(value)) throw new Error('İş listesi biçimi geçersiz.');
      return JSON.stringify(value.filter(item => item && typeof item.id === 'string' && typeof item.ref === 'string' && typeof item.title === 'string' && statuses.includes(item.status)).slice(0,300).map(item => ({id:item.id.slice(0,80),ref:item.ref.slice(0,60),title:item.title.slice(0,160),due:validDate(item.due)?item.due:'',status:item.status,createdAt:typeof item.createdAt==='string'?item.createdAt:''})));
    }
    if (key === 'gumrukVardiyaTakvimiV2') {
      const value = parseJson(raw,key), validGroups = groups => groups && ['day','night','rest'].every(role => Number.isInteger(groups[role]) && groups[role] >= 1 && groups[role] <= 3);
      if (!value || !validDate(value.start) || !Array.isArray(value.assignments) || value.assignments.length !== 6 || !value.assignments.every(validGroups) || !Number.isInteger(Number(value.group)) || Number(value.group)<1 || Number(value.group)>3) throw new Error('Vardiya düzeni biçimi geçersiz.');
      return JSON.stringify({start:value.start,group:Number(value.group),assignments:value.assignments});
    }
    if (key === 'gumrukVardiyaTakvimiV1') {
      const value = parseJson(raw,key);
      if (!value || !validDate(value.start) || !Array.isArray(value.days) || value.days.length !== 6 || !value.days.every(day => Number.isInteger(Number(day)) && Number(day)>=1 && Number(day)<=3)) throw new Error('Eski vardiya yedeği biçimi geçersiz.');
      return JSON.stringify({start:value.start,group:Number(value.group)||1,days:value.days.map(Number)});
    }
    if (key === 'gumrukGeciciGorevV1') {
      const value = parseJson(raw,key);
      if (!value || !validDate(value.start) || !Number.isFinite(Number(value.days)) || Number(value.days)<1 || Number(value.days)>3650) throw new Error('Geçici görev yedeği biçimi geçersiz.');
      return JSON.stringify({start:value.start,days:Number(value.days)});
    }
    throw new Error('Desteklenmeyen yedek alanı.');
  };
  const backupStatus = message => { $('toolBackupStatus').textContent = message; };
  $('toolBackupExport').addEventListener('click', () => {
    const data = {};
    backupKeys.forEach(key => { const value = localStorage.getItem(key); if (value !== null) data[key] = value; });
    const backup = {app:'gumruk-paneli',formatVersion:1,createdAt:new Date().toISOString(),data};
    const blob = new Blob([JSON.stringify(backup,null,2)],{type:'application/json;charset=utf-8'}), url = URL.createObjectURL(blob), link = document.createElement('a');
    link.href=url; link.download=`gumruk-paneli-yedek-${dateKey(new Date())}.json`; link.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
    backupStatus('Yedek dosyası indirildi. İçeriği notlar ve iş kayıtlarını kapsayabilir.');
  });
  $('toolBackupChoose').addEventListener('click', () => $('toolBackupInput').click());
  $('toolBackupInput').addEventListener('change', async event => {
    const file = event.target.files && event.target.files[0]; if (!file) return;
    try {
      if (file.size > 2_000_000) throw new Error('Yedek dosyası 2 MB sınırını aşıyor.');
      const backup = JSON.parse(await file.text());
      if (!backup || backup.app !== 'gumruk-paneli' || backup.formatVersion !== 1 || !backup.data || typeof backup.data !== 'object' || Array.isArray(backup.data)) throw new Error('Bu dosya tanınan bir Gümrük Paneli yedeği değil.');
      const cleaned = {};
      backupKeys.forEach(key => { if (Object.prototype.hasOwnProperty.call(backup.data,key)) cleaned[key] = cleanBackupValue(key,backup.data[key]); });
      if (!confirm('Yedek geri yüklenecek. Desteklenen panel kayıtları yedekteki hâle geçecek; yedekte bulunmayan kayıtlar silinecek. Devam edilsin mi?')) return;
      const previous = Object.fromEntries(backupKeys.map(key => [key,localStorage.getItem(key)]));
      try {
        backupKeys.forEach(key => { if (Object.prototype.hasOwnProperty.call(cleaned,key)) localStorage.setItem(key,cleaned[key]); else localStorage.removeItem(key); });
      } catch (error) {
        backupKeys.forEach(key => { const value=previous[key]; if(value===null)localStorage.removeItem(key);else localStorage.setItem(key,value); });
        throw error;
      }
      backupStatus('Yedek geri yüklendi; panel yenileniyor…'); location.reload();
    } catch (error) { backupStatus(`Geri yüklenemedi: ${error.message}`); }
    finally { event.target.value = ''; }
  });
})();
