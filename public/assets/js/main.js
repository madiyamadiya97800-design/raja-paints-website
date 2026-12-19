/* H A RAJA RAJA PAINTS — site behaviour */
(function () {
  'use strict';

  /* Header shrink on scroll */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* Mobile drawer */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  if (burger && drawer) {
    var closeDrawer = function () {
      drawer.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    burger.addEventListener('click', function () {
      var open = !drawer.classList.contains('open');
      drawer.classList.toggle('open', open);
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  /* Reveal on scroll */
  var reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* Current year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* Product dropdown -> prefill quote form + product links */
  var params = new URLSearchParams(window.location.search);
  var product = params.get('product');
  if (product) {
    var select = document.querySelector('select[name="product"]');
    if (select) {
      Array.prototype.forEach.call(select.options, function (opt) {
        if (opt.value === product) select.value = product;
      });
    }
  }
})();

/* Hero slideshow: rotates railway photos continuously.
   Only stops for reduced-motion; while the tab is hidden the tick is
   skipped but the timer keeps running, so it resumes on its own. */
(function () {
  'use strict';
  var box = document.querySelector('[data-hero-slides]');
  if (!box) return;

  var slides = Array.prototype.slice.call(box.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(box.querySelectorAll('.hero-dots button'));
  if (slides.length < 2) return;

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var index = 0;
  var timer = null;

  function show(i) {
    index = ((i % slides.length) + slides.length) % slides.length;
    slides.forEach(function (slide, n) {
      var active = n === index;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
    dots.forEach(function (dot, n) {
      var active = n === index;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
  }

  function start() {
    if (timer) { window.clearInterval(timer); timer = null; }
    if (reduced) return;
    timer = window.setInterval(function () {
      if (document.hidden) return;
      show(index + 1);
    }, 4200);
  }

  dots.forEach(function (dot, n) {
    dot.addEventListener('click', function () { show(n); start(); });
  });

  show(0);
  start();
})();

/* Home page only: swap the gradient cards for real product photos when a
   photo has been added to site/assets/img/products/. The manifest is written
   by build_site.py, so the page stays light when no photos exist yet. */
(function () {
  'use strict';
  var cards = document.querySelectorAll('[data-photo]');
  if (!cards.length || !window.fetch) return;

  fetch('assets/img/products/photos.json', { cache: 'no-store' })
    .then(function (res) { return res.ok ? res.json() : {}; })
    .then(function (map) {
      cards.forEach(function (card) {
        var slug = card.getAttribute('data-photo');
        var thumb = card.classList.contains('thumb') ? card : card.querySelector('.thumb');
        var url = map && map[slug];
        if (!thumb || !url || thumb.querySelector('img')) return;

        var article = card.closest ? card.closest('.card') : null;
        var title = (article || card).querySelector ? (article || card).querySelector('h3 a') : null;
        var img = new Image();
        img.className = 'thumb-photo';
        img.alt = (title ? title.textContent : 'Product') + ' pack';
        img.onload = function () {
          var tag = thumb.querySelector('.thumb-tag');
          if (tag) tag.parentNode.removeChild(tag);
          thumb.classList.add('photo');
          thumb.appendChild(img);
        };
        img.src = url;
      });
    })
    .catch(function () { /* keep the designed gradient card */ });
})();

/* Retail paint quantity estimator — quantities only, no prices. */
(function () {
  'use strict';
  var area = document.getElementById('est-area');
  if (!area) return;

  var surface = document.getElementById('est-surface');
  var coats = document.getElementById('est-coats');
  var outPutty = document.getElementById('est-putty');
  var outPrimer = document.getElementById('est-primer');
  var outPaint = document.getElementById('est-paint');
  var note = document.getElementById('est-note');
  var waBtn = document.getElementById('est-wa');

  var coverage = { interior: 100, exterior: 90, enamel: 100 };

  function round1(n) { return Math.round(n * 10) / 10; }

  function fmt(n, unit) {
    var v = n >= 1000 ? Math.round(n) : round1(n);
    return v.toLocaleString('en-IN') + ' ' + unit;
  }

  function update() {
    var hi = document.documentElement.lang === 'hi';
    var a = parseFloat(area.value);
    if (!a || a < 10) {
      outPutty.textContent = '—';
      outPrimer.textContent = '—';
      outPaint.textContent = '—';
      note.textContent = hi
        ? 'अनुमान देखने के लिए दीवार का क्षेत्र भरें।'
        : 'Enter the wall area to see an estimate.';
      if (waBtn) {
        waBtn.href = 'https://wa.me/919977865152?text=' + encodeURIComponent(
          hi ? 'नमस्ते, पेंट का कोटेशन चाहिए।' : 'Hello, I need a paint quotation.');
      }
      return;
    }
    var c = parseInt(coats.value, 10) || 2;
    var cov = coverage[surface.value] || 100;

    var putty = (a / 8) * 1.1;
    var primer = (a / 120) * 1.1;
    var paint = ((a / cov) * c) * 1.1;

    var puttyText = fmt(putty, 'kg');
    var primerText = fmt(primer, 'L');
    var paintText = fmt(paint, 'L');

    outPutty.textContent = puttyText;
    outPrimer.textContent = primerText;
    outPaint.textContent = paintText;
    note.textContent = hi
      ? c + ' कोट के हिसाब से अनुमानित मात्रा, लगभग 10% वेस्टेज सहित। सटीक मात्रा और कोटेशन के लिए संपर्क करें।'
      : 'Approximate quantity for ' + c + ' coat' + (c > 1 ? 's' : '') + ', including about 10% wastage. Contact us for the exact quantity and quotation.';

    if (waBtn) {
      var surfaceText = surface.options[surface.selectedIndex].text;
      var lines = hi
        ? ['नमस्ते, पेंट का कोटेशन चाहिए।',
           'दीवार का क्षेत्र: ' + a + ' वर्ग फुट',
           'सतह: ' + surfaceText,
           'फिनिश कोट: ' + c,
           'पुट्टी: ' + puttyText,
           'प्राइमर: ' + primerText,
           'टॉपकोट: ' + paintText]
        : ['Hello, I need a paint quotation.',
           'Wall area: ' + a + ' sq ft',
           'Surface: ' + surfaceText,
           'Finish coats: ' + c,
           'Putty: ' + puttyText,
           'Primer: ' + primerText,
           'Topcoat: ' + paintText];
      waBtn.href = 'https://wa.me/919977865152?text=' + encodeURIComponent(lines.join('\n'));
    }
  }

  area.addEventListener('input', update);
  if (surface) surface.addEventListener('change', update);
  if (coats) coats.addEventListener('change', update);
  update();
})();

/* Retail pincode check — Khandwa city gets 2-hour delivery. */
(function () {
  'use strict';
  var input = document.getElementById('pin-input');
  var btn = document.getElementById('pin-btn');
  var box = document.getElementById('pin-result');
  if (!input || !btn || !box) return;

  var hi = document.documentElement.lang === 'hi';

  function check() {
    var pin = (input.value || '').replace(/\D/g, '');
    input.value = pin;
    if (pin.length !== 6) {
      box.className = 'pin-result no';
      box.textContent = hi ? 'कृपया 6 अंकों का सही पिनकोड भरें।' : 'Please enter a valid 6-digit pincode.';
      return;
    }
    if (pin === '450001') {
      box.className = 'pin-result ok';
      box.textContent = hi
        ? 'खंडवा शहर (450001): स्टॉक में मौजूद सामान की 2 घंटे में एक्सप्रेस डिलीवरी। ऑर्डर की पुष्टि के लिए कॉल करें।'
        : 'Khandwa city (450001): 2-hour express delivery for in-stock material. Call us to confirm your order.';
    } else if (pin.indexOf('450') === 0) {
      box.className = 'pin-result ok';
      box.textContent = hi
        ? 'खंडवा ज़िला: ऑर्डर दुकान से सड़क मार्ग से भेजा जाएगा। समय की पुष्टि के लिए कॉल करें।'
        : 'Khandwa district: your order is dispatched from our store by road. Call to confirm timing.';
    } else {
      box.className = 'pin-result no';
      box.textContent = hi
        ? 'हम भरोसेमंद ट्रांसपोर्टर से पूरे भारत में डिस्पैच करते हैं। डिलीवरी अनुमान के लिए पिनकोड WhatsApp पर भेजें।'
        : 'We dispatch across India by trusted transporters. Send this pincode on WhatsApp for a delivery estimate.';
    }
  }

  btn.addEventListener('click', check);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); check(); }
  });
})();
