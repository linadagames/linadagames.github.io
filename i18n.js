/* Language: Turkish on Turkish devices (Turkish language or Turkey region), English otherwise.
   Visitors can also switch with the TR / EN button in the header; the choice is remembered. */
(function () {
  var TR = {
    'nav.home': 'Ana Sayfa',
    'nav.games': 'Oyunlar',
    'nav.privacy': 'Gizlilik',
    'footer.games': 'Oyunlar',
    'footer.privacy': 'Gizlilik Politikası',
    'hero.title': 'Her an için <span>bir oyun.</span>',
    'hero.text': 'Linada Games bağımsız bir mobil oyun stüdyosu. Rahatlatıcı bulmacalardan hızlı arcade koşularına kadar, öğrenmesi kolay ama bırakması zor oyunlar yapıyoruz.',
    'tag.free': 'Ücretsiz',
    'genre.puzzle': 'Bulmaca',
    'genre.arcade': 'Arcade',
    'genre.racing': 'Yarış',
    'filter.all': 'Tümü',
    'home.games': 'Oyunlarımız',
    'home.gamesText': 'Bulmaca ve arcade oyunları: Google Play’de ve App Store’da ücretsiz.',
    'home.allGames': 'Tüm oyunlar',
    'games.title': '<span>Oyunlarımız</span>',
    'games.text': 'Herkes için bulmaca ve arcade oyunları. Öğrenmesi kolay, bırakması zor. Google Play’den ya da App Store’dan indirin.',
    'store.soon': 'Çok yakında',
    'store.appstore': 'App Store’da',
    'store.download': 'HEMEN İNDİRİN',
    'store.get': 'HEMEN İNDİRİN',
    'name.wiggly': 'Kıvrık Kertenkeleler',
    'name.boltpop': 'Vidala!',
    'name.mindmath': 'Kafa Hesabı: Matematik Bulmaca',
    "footer.tm": "Apple ve App Store, Apple Inc.'in ticari markalarıdır. Google Play, Google LLC'nin ticari markasıdır.",
    "link.privacy": "Gizlilik politikası",
    "about.title": "Stüdyo hakkında",
    "about.text": "Linada Games küçük, bağımsız bir mobil oyun stüdyosu. Günün birkaç dakikasına sığan, sakin ve keyifli oyunlar yapıyoruz; her mesajı okuyoruz.",
    "about.contact": "Bize yazın",
    "tag.timber-gates": "Tahta blok bulmaca",
    "desc.timber-gates": "Tahta blokları kendi renklerindeki kapıdan kaydırarak çıkar. Süre bitmeden tahtayı temizle.",
    "chip.timber-gates.0": "500 bölüm",
    "chip.timber-gates.1": "14 dil",
    "chip.timber-gates.2": "Ücretsiz",
    "tag.bus-depot-puzzle": "Otobüs bulmacası",
    "desc.bus-depot-puzzle": "Sıkışan garajı boşalt, her yolcuyu kendi rengindeki otobüse bindir.",
    "chip.bus-depot-puzzle.0": "450 bölüm",
    "chip.bus-depot-puzzle.1": "14 dil",
    "chip.bus-depot-puzzle.2": "İnternetsiz oynanır",
    "tag.marble-twist": "Boru bulmacası",
    "desc.marble-twist": "Boruları çevir, her bilyeyi kendi rengindeki kutuya akıt.",
    "chip.marble-twist.0": "2000 bölüm",
    "chip.marble-twist.1": "Günlük görevler",
    "chip.marble-twist.2": "Güçlendiriciler",
    "tag.bolt-pop": "Vida bulmacası",
    "desc.bolt-pop": "Vidaları sök, plakaları düşür, her kutuyu kendi rengindeki vidalarla doldur.",
    "chip.bolt-pop.0": "2000 bölüm",
    "chip.bolt-pop.1": "39 resim",
    "chip.bolt-pop.2": "6 güçlendirici",
    "tag.color-gate-puzzle": "Blok kaydırma",
    "desc.color-gate-puzzle": "Renkli blokları aynı renkteki kapılara kaydır ve tahtayı temizle.",
    "chip.color-gate-puzzle.0": "2000 bölüm",
    "chip.color-gate-puzzle.1": "Her 10 bölümde zor bölüm",
    "chip.color-gate-puzzle.2": "İnternetsiz oynanır",
    "tag.colorbus": "3B otopark bulmacası",
    "desc.colorbus": "Her otobüsü sıkışıklıktan çıkar ve kendi rengindeki yolcularla doldur.",
    "chip.colorbus.0": "3B bulmaca",
    "chip.colorbus.1": "Her bölümde yeni bir şey",
    "chip.colorbus.2": "Hesap gerekmez",
    "tag.numblitz": "Sayı koşusu",
    "desc.numblitz": "Koş, en iyi kapıları seç, sayını büyüt ve daha büyük rakipleri yut.",
    "chip.numblitz.0": "2000 bölüm",
    "chip.numblitz.1": "3 güçlendirici",
    "chip.numblitz.2": "Her 10 bölümde yeni tema",
    "tag.mind-math": "Matematik bulmacası",
    "desc.mind-math": "Toplama, çıkarma, çarpma ve bölmeden oluşan çapraz sayı bulmacalarını çöz.",
    "chip.mind-math.0": "1500 bölüm",
    "chip.mind-math.1": "Günlük bulmaca",
    "chip.mind-math.2": "Koyu mod",
    "tag.wiggly-lizards": "Kertenkele bulmacası",
    "desc.wiggly-lizards": "Renkli kertenkeleleri süre bitmeden kendi renklerindeki yuvaya götür.",
    "chip.wiggly-lizards.0": "2000 bölüm",
    "chip.wiggly-lizards.1": "20 dünya",
    "chip.wiggly-lizards.2": "Günlük bulmaca",
    "tag.match-royal": "Eşleştirme bulmacası",
    "desc.match-royal": "Taşları eşleştir, bölümleri patlat ve kralın şatolarını kurmasına yardım et.",
    "chip.match-royal.0": "10 şato",
    "chip.match-royal.1": "Kurtarma bölümleri",
    "chip.match-royal.2": "16 dil",
    'title.games': 'Oyunlar · Linada Games',
    'title.privacy': 'Gizlilik Politikası · Linada Games'
  };
  function deviceLang() {
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    var first = String(list[0] || 'en').toLowerCase();
    if (first.slice(0, 2) === 'tr' || /[-_]tr$/.test(first)) return 'tr';
    return 'en';
  }
  function saved() { try { return localStorage.getItem('lang'); } catch (e) { return null; } }
  function save(l) { try { localStorage.setItem('lang', l); } catch (e) {} }
  var lang = saved() === 'tr' || saved() === 'en' ? saved() : deviceLang();
  var originalTitle;

  function apply(l) {
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.hasAttribute('data-en')) el.setAttribute('data-en', el.innerHTML);
      el.innerHTML = l === 'tr' && TR[el.getAttribute('data-i18n')] ? TR[el.getAttribute('data-i18n')] : el.getAttribute('data-en');
    }
    if (originalTitle === undefined) originalTitle = document.title;
    var t = document.querySelector('meta[name="i18n-title"]');
    if (l === 'tr' && t && t.content === 'title.privacy') document.title = originalTitle.replace('Privacy Policy', 'Gizlilik Politikası');
    else document.title = l === 'tr' && t && TR[t.content] ? TR[t.content] : originalTitle;
    var soon = document.querySelectorAll('.store.disabled');
    for (var j = 0; j < soon.length; j++) soon[j].title = l === 'tr' ? 'Çok yakında' : 'Coming soon';
    document.documentElement.lang = l;
    var blocks = document.querySelectorAll('[data-lang]');
    for (var k = 0; k < blocks.length; k++) blocks[k].hidden = blocks[k].getAttribute('data-lang') !== l;
    var btn = document.getElementById('lang-switch');
    if (btn) { btn.textContent = l === 'tr' ? 'EN' : 'TR'; btn.setAttribute('aria-label', l === 'tr' ? 'Switch to English' : 'Türkçeye geç'); }
  }

  function setTheme(t) {
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (e) {}
  }
  function addTheme(nav) {
    if (!nav || document.getElementById('theme-switch')) return;
    var b = document.createElement('button');
    b.id = 'theme-switch'; b.type = 'button'; b.className = 'theme-switch'; b.setAttribute('aria-label', 'Dark / light mode');
    b.innerHTML = '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    b.addEventListener('click', function () { setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); });
    nav.parentNode.appendChild(b);
  }
  function init() {
    var nav = document.querySelector('.site-header .nav');
    if (nav && !document.getElementById('lang-switch')) {
      var b = document.createElement('button');
      b.id = 'lang-switch'; b.type = 'button'; b.className = 'lang-switch';
      b.addEventListener('click', function () { lang = lang === 'tr' ? 'en' : 'tr'; save(lang); apply(lang); });
      nav.parentNode.appendChild(b);
    }
    addTheme(nav);
    apply(lang);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
