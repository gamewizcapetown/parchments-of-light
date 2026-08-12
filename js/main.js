/* ============================================================
   Parchments of Light — main.js
   Gallery render, modal, verse rotator, reveal, header, form
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Gallery data ---------- */
  var styles = [
    {
      id: 'kufic',
      letter: 'ك',
      name: 'Kufic',
      arabic: 'الكوفيّ',
      phrase: 'بِسْمِ اللَّهِ',
      font: "'Reem Kufi', sans-serif",
      size: '44px',
      base: '#3a5f4c',
      color: '#f6efe0',
      desc: 'The geometric ancestor — angular, upright, and majestic. The script of the earliest Qur’anic manuscripts.',
      story: 'Kufic is the eldest of the scripts, born in the garrison city of Kufa. Its architecture is a discipline: letters stand as small monuments of ink, restrained and ordered. With its bold, planar strokes it turned entire pages of the Qur’an into fields of black and gold geometry that still arrest the eye across fourteen centuries.',
      adab: 'قَالُوا: إِنَّ الْكُوفِيَّ عُلُومُهُ حِكْمَةٌ — Kufic teaches that order itself can be a form of reverence.'
    },
    {
      id: 'naskh',
      letter: 'ن',
      name: 'Naskh',
      arabic: 'النَّسْخ',
      phrase: 'اقْرَأْ بِاسْمِ رَبِّكَ',
      font: "'Amiri', serif",
      size: '34px',
      base: '#123f33',
      color: '#f6efe0',
      desc: 'The clear, balanced copyist’s hand that carries the Qur’an in mushafs and masjids the world over.',
      story: '“Naskh” means the act of copying, and it earned that name by carrying the Sacred Text through generation after generation. Ibn Muqla, the master of script measurement, codified its proportions — every letter weighed against the point of the qalam. Graceful, legible, and utterly trustworthy, Naskh remains the voice the Written Word speaks in best.',
      adab: 'الْقُرْآنُ أَمَانَةٌ — Copy it only as you would speak it: clearly, and with reverence.'
    },
    {
      id: 'thuluth',
      letter: 'ث',
      name: 'Thuluth',
      arabic: 'الثُّلُث',
      phrase: 'لَا إِلَٰهَ إِلَّا اللَّهُ',
      font: "'Amiri', serif",
      size: '30px',
      base: '#7a2f2b',
      color: '#f6efe0',
      desc: 'The towering, regal giant — one-third of the qalam’s incline, hence its name. The script of domes and titles.',
      story: 'Thuluth is the calligrapher’s grand gesture. Its sweeping descenders and swelling curves make it the crown of epigraphy — the style chosen for mosque portals, dome interiors, and the names of the Lord and His Prophet. Mastering it takes the longest, for it demands a pen that bends like a branch in wind yet lands every stroke in perfect scale.',
      adab: 'مَنْ أَرَادَ الْعُلُوَّ فَلْيَتَوَاضَعْ — he who would master the tall script must first bend low.'
    },
    {
      id: 'diwani',
      letter: 'د',
      name: 'Diwani',
      arabic: 'الدِّيوَانِيّ',
      phrase: 'مُحَمَّدٌ رَسُولُ اللَّهِ',
      font: "'Gulzar', serif",
      size: '38px',
      base: '#33465c',
      color: '#f6efe0',
      desc: 'The flowing court hand of the Ottomans — letters intertwined like vines beneath the royal seal.',
      story: 'Refined in the Ottoman chancery (the diwan), this script is a dance. Letters lean into one another, curving and curling until a single word becomes an ornament. Once used for royal correspondence, it carries a nobility of motion — every phrase a bow, every dot a jewel set in its place.',
      adab: 'الْعِفَّةُ تَزِينُ الْحُرُوفَ — restraint, too, has its grace.'
    },
    {
      id: "ruqah",
      letter: 'ر',
      name: "Ruq'ah",
      arabic: 'الرُّقْعَة',
      phrase: 'وَتَوَكَّلْ عَلَى اللَّهِ',
      font: "'Aref Ruqaa', serif",
      size: '40px',
      base: '#4a5d3a',
      color: '#f6efe0',
      desc: 'The everyday hand — quick, humane, and warm. The script of letters, notes, and the hours between prayers.',
      story: 'Ruq’ah is calligraphy softened into daily life. Born of the need for a swift and simple hand, it sacrifices ornament for sincerity — its lines short, its loops spare, its beauty unassuming. It is the script of the quiet believer: the one who writes du’a at night, notes in the margin, and a line to a friend at dawn.',
      adab: 'أَحِبَّ لِأَخِيكَ مَا تُحِبُّ لِنَفْسِكَ — write for others as you would be written for.'
    },
    {
      id: 'muhaqqaq',
      letter: 'م',
      name: 'Muhaqqaq',
      arabic: 'الْمُحَقَّق',
      phrase: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      font: "'Noto Naskh Arabic', serif",
      size: '28px',
      base: '#5c3a1e',
      color: '#f6efe0',
      desc: 'The bold, precise hand of great Qur’anic codices — “the verified,” written with exacting measure.',
      story: 'Muhaqqaq means “verified” or “executed with accuracy,” and it truly is. Its tall, erect alifs and wide horizontal sweeps made it the favoured script for the great illuminated Qur’ans of the Mamluk period, where entire verses were distributed across gilded pages with the patience of the faithful. It is elegance with evidence.',
      adab: 'الْعِلْمُ قَبْلَ الْقَوْلِ وَالْعَمَلِ — measure before you mark.'
    }
  ];

  /* ---------- Gallery render ---------- */
  var grid = document.getElementById('galleryGrid');
  if (grid) {
    grid.innerHTML = styles.map(function (s) {
      return [
        '<article class="style-card" role="listitem" tabindex="0" data-id="' + s.id + '">',
        '  <div class="arch" style="--base:' + s.base + ';--st-font:' + s.font + ';--st-size:' + s.size + ';--st-color:' + s.color + '">',
        '    <span class="art" dir="rtl" lang="ar">' + s.phrase + '</span>',
        '  </div>',
        '  <div class="style-info">',
        '    <span class="letter" aria-hidden="true">' + s.letter + '</span>',
        '    <h3>' + s.name + '</h3>',
        '    <span class="script-name" dir="rtl" lang="ar">' + s.arabic + '</span>',
        '    <p class="desc">' + s.desc + '</p>',
        '    <button class="btn-text" type="button">Read its story <span aria-hidden="true">&rarr;</span></button>',
        '  </div>',
        '</article>'
      ].join('');
    }).join('');
  }

  /* ---------- Modal ---------- */
  var modal = document.getElementById('modal');
  var modalArt = document.getElementById('modalArt');
  var modalTitle = document.getElementById('modalTitle');
  var modalScript = document.getElementById('modalScript');
  var modalStory = document.getElementById('modalStory');
  var modalAdab = document.getElementById('modalAdab');
  var modalClose = document.getElementById('modalClose');

  function findStyle(id) {
    for (var i = 0; i < styles.length; i++) {
      if (styles[i].id === id) return styles[i];
    }
    return null;
  }

  function openModal(id) {
    var s = findStyle(id);
    if (!s) return;
    modalArt.innerHTML = '<span class="big-phrase" dir="rtl" lang="ar">' + s.phrase + '</span>';
    modalArt.style.setProperty('--base', s.base);
    modalArt.style.setProperty('--st-font', s.font);
    modalArt.style.setProperty('--st-size', s.size);
    modalArt.style.setProperty('--st-color', s.color);
    modalTitle.textContent = s.name;
    modalScript.textContent = s.arabic;
    modalStory.textContent = s.story;
    modalAdab.setAttribute('dir', 'rtl');
    modalAdab.textContent = s.adab;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (grid) {
    grid.addEventListener('click', function (ev) {
      var card = ev.target.closest('.style-card');
      if (card) openModal(card.getAttribute('data-id'));
    });
    grid.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' || ev.key === ' ') {
        var card = ev.target.closest('.style-card');
        if (card) { ev.preventDefault(); openModal(card.getAttribute('data-id')); }
      }
    });
  }

  if (modal) {
    modal.addEventListener('click', function (ev) {
      if (ev.target === modal) closeModal();
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') closeModal();
  });

  /* ---------- Verse rotator ---------- */
  var verses = [
    {
      ar: 'اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
      en: 'Read: in the name of your Lord who created.',
      ref: 'Al-‘Alaq, 96:1'
    },
    {
      ar: 'فَاذْكُرُونِي أَذْكُرْكُمْ',
      en: 'So remember Me; I will remember you.',
      ref: 'Al-Baqarah, 2:152'
    },
    {
      ar: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
      en: 'Indeed, with difficulty there is ease.',
      ref: 'Ash-Sharh, 94:6'
    },
    {
      ar: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
      en: 'And say: My Lord, increase me in knowledge.',
      ref: 'Ta-Ha, 20:114'
    },
    {
      ar: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
      en: 'Verily, in the remembrance of Allah do hearts find rest.',
      ref: 'Ar-Ra‘d, 13:28'
    }
  ];

  var verseStage = document.getElementById('verseStage');
  var verseArabic = document.getElementById('verseArabic');
  var verseTranslation = document.getElementById('verseTranslation');
  var verseRef = document.getElementById('verseRef');
  var verseDots = document.getElementById('verseDots');
  var verseIndex = 0;
  var verseTimer = null;

  function renderVerse(i) {
    var v = verses[i];
    verseIndex = i;
    verseStage.classList.add('is-swapping');
    verseArabic.textContent = v.ar;
    verseTranslation.textContent = v.en;
    verseRef.textContent = v.ref;
    var dots = verseDots.querySelectorAll('button');
    for (var d = 0; d < dots.length; d++) {
      dots[d].classList.toggle('active', d === i);
    }
    setTimeout(function () {
      verseStage.classList.remove('is-swapping');
    }, 650);
  }

  function startVerseRotation() {
    verseTimer = setInterval(function () {
      renderVerse((verseIndex + 1) % verses.length);
    }, 7000);
  }

  if (verseStage && verseDots) {
    verseDots.innerHTML = verses.map(function (_, i) {
      return '<button type="button" aria-label="Verse ' + (i + 1) + '"' + (i === 0 ? ' class="active"' : '') + '></button>';
    }).join('');
    verseDots.addEventListener('click', function (ev) {
      if (ev.target.tagName === 'BUTTON') {
        var btns = verseDots.querySelectorAll('button');
        for (var i = 0; i < btns.length; i++) {
          if (btns[i] === ev.target) {
            clearInterval(verseTimer);
            renderVerse(i);
            startVerseRotation();
            break;
          }
        }
      }
    });
    renderVerse(0);
    startVerseRotation();
  }

  /* ---------- Reveal on scroll ---------- */
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal, .verse-stage').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal, .verse-stage').forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById('siteHeader');
  var onScroll = function () {
    header.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('open');
      navToggle.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
    });

    siteNav.addEventListener('click', function (ev) {
      if (ev.target.tagName === 'A') {
        siteNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contactForm');
  var formStatus = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = document.getElementById('cName').value.trim();
      var email = document.getElementById('cEmail').value.trim();
      var text = document.getElementById('cText').value.trim();

      if (!name || !email || !text) {
        formStatus.textContent = 'Please complete your name, email, and the text you wish to have written.';
        formStatus.className = 'form-status error';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.textContent = 'That email address does not look quite right.';
        formStatus.className = 'form-status error';
        return;
      }

      formStatus.textContent = 'بَارَكَ اللَّهُ فِيكُمْ — your request is received. We will write back to you with intention and honesty.';
      formStatus.className = 'form-status success';
      form.reset();
    });
  }
})();