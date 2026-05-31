/* ============================================================
   Wajih Portfolio | script.js
   ── EMAILJS SETUP ──────────────────────────────────────────
   1. https://www.emailjs.com  (free account)
   2. Add Email Service (Gmail) → copy SERVICE ID
   3. Create Template: {{from_name}} {{from_email}}
      {{subject}} {{message}}  → copy TEMPLATE ID
   4. Account → copy PUBLIC KEY
   5. Paste the 3 values below
   ────────────────────────────────────────────────────────── */
const EJS_KEY = 'YOUR_PUBLIC_KEY';
const EJS_SERVICE = 'YOUR_SERVICE_ID';
const EJS_TEMPLATE = 'YOUR_TEMPLATE_ID';

/* ════════════════════════════════════
   Everything runs after DOM is ready
════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {

  /* ── PRELOADER ─────────────────── */
  const pre = document.createElement('div');
  pre.id = 'preloader';
  Object.assign(pre.style, {
    position: 'fixed', inset: '0', zIndex: '9999', background: '#070709',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    flexDirection: 'column', gap: '22px'
  });
  pre.innerHTML =
    '<div style="font-family:Syne,sans-serif;font-size:28px;font-weight:800;color:#fff;">' +
    'Wa<span style="color:#a78bfa">jih</span>' +
    '</div>' +
    '<div style="width:180px;height:2px;background:rgba(255,255,255,0.07);border-radius:2px;overflow:hidden;">' +
    '<div id="preBar" style="height:100%;width:0%;background:linear-gradient(90deg,#7c3aed,#a855f7);transition:width 0.06s linear;border-radius:2px;"></div>' +
    '</div>' +
    '<div id="prePct" style="font-family:Inter,sans-serif;font-size:11px;letter-spacing:3px;color:rgba(167,139,250,0.4);">0%</div>';
  document.body.prepend(pre);

  let pct = 0;
  const preInt = setInterval(function () {
    pct = Math.min(100, pct + Math.random() * 13 + 5);
    var bar = document.getElementById('preBar');
    var lbl = document.getElementById('prePct');
    if (bar) bar.style.width = pct + '%';
    if (lbl) lbl.textContent = Math.round(pct) + '%';
    if (pct >= 100) { clearInterval(preInt); setTimeout(endPre, 250); }
  }, 50);

  function endPre() {
    Object.assign(pre.style, { transition: 'opacity .5s ease,transform .5s ease', opacity: '0', transform: 'translateY(-14px)' });
    setTimeout(function () { pre.remove(); }, 580);
  }

  /* ── CUSTOM CURSOR ─────────────── */
  var dot = document.createElement('div'); dot.id = 'cursorDot';
  var ring = document.createElement('div'); ring.id = 'cursorRing';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  var mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; });

  function moveCursor() {
    rx += (mx - rx) * 0.11;
    ry += (my - ry) * 0.11;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    requestAnimationFrame(moveCursor);
  }
  moveCursor();

  document.querySelectorAll('a, button, .project-card, .skill-card, .service-card, .stat-card').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      dot.style.width = '11px'; dot.style.height = '11px';
      ring.style.width = '52px'; ring.style.height = '52px';
      ring.style.borderColor = 'rgba(167,139,250,.85)';
    });
    el.addEventListener('mouseleave', function () {
      dot.style.width = '6px'; dot.style.height = '6px';
      ring.style.width = '34px'; ring.style.height = '34px';
      ring.style.borderColor = 'rgba(167,139,250,.45)';
    });
  });

  /* ── CANVAS PARTICLES ──────────── */
  var cnv = document.getElementById('bgCanvas');
  if (!cnv) return;
  var ctx = cnv.getContext('2d');
  var W, H, pts = [];

  function resizeCnv() {
    W = cnv.width = window.innerWidth;
    H = cnv.height = window.innerHeight;
  }
  resizeCnv();
  window.addEventListener('resize', function () { resizeCnv(); buildPts(); });

  function Pt() { this.reset(); }
  Pt.prototype.reset = function () {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - .5) * .28;
    this.vy = (Math.random() - .5) * .28;
    this.r = Math.random() * 1.3 + .4;
    this.a = Math.random() * .5 + .1;
    this.h = 255 + Math.random() * 45;
  };
  Pt.prototype.tick = function () {
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  };
  Pt.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = 'hsla(' + this.h + ',80%,75%,' + this.a + ')';
    ctx.fill();
  };

  function buildPts() {
    pts = [];
    for (var i = 0; i < 100; i++) pts.push(new Pt());
  }
  buildPts();

  function connectPts() {
    for (var i = 0; i < pts.length; i++) {
      for (var j = i + 1; j < pts.length; j++) {
        var dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < 88) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = 'rgba(139,92,246,' + (.1 * (1 - d / 88)) + ')';
          ctx.lineWidth = .5;
          ctx.stroke();
        }
      }
    }
  }

  (function loopPts() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach(function (p) { p.tick(); p.draw(); });
    connectPts();
    requestAnimationFrame(loopPts);
  })();

  /* mouse repel */
  document.addEventListener('mousemove', function (e) {
    pts.forEach(function (p) {
      var dx = p.x - e.clientX, dy = p.y - e.clientY;
      var d = Math.sqrt(dx * dx + dy * dy);
      if (d < 70) { p.vx += dx / d * .4; p.vy += dy / d * .4; }
    });
  });

  /* ── TEXT SCRAMBLE ─────────────── */
  function Scramble(el) {
    this.el = el;
    this.chars = '!<>-_\\/[]{}=+*^?#ABCDabcd0123456789';
    this.run = this.run.bind(this);
  }
  Scramble.prototype.go = function (txt) {
    var self = this, old = this.el.innerText,
      len = Math.max(old.length, txt.length);
    var p = new Promise(function (r) { self.done = r; });
    self.q = []; self.f = 0;
    for (var i = 0; i < len; i++) {
      var s = Math.floor(Math.random() * 14), e = s + Math.floor(Math.random() * 14);
      self.q.push({ from: old[i] || '', to: txt[i] || '', s: s, e: e });
    }
    cancelAnimationFrame(self.raf); self.run(); return p;
  };
  Scramble.prototype.run = function () {
    var self = this, out = '', done = 0;
    for (var i = 0; i < self.q.length; i++) {
      var item = self.q[i];
      if (self.f >= item.e) { done++; out += item.to; }
      else if (self.f >= item.s) {
        if (!item.ch || Math.random() < .3) {
          item.ch = self.chars[Math.floor(Math.random() * self.chars.length)];
        }
        out += '<span style="color:#a78bfa;opacity:.65">' + item.ch + '</span>';
      } else { out += item.from; }
    }
    self.el.innerHTML = out;
    if (done === self.q.length) { self.done(); }
    else { self.raf = requestAnimationFrame(self.run); self.f++; }
  };

  /* ── SAFE WORD SPLIT ───────────── */
  function splitWords(sel) {
    document.querySelectorAll(sel).forEach(function (el) {
      var nodes = Array.from(el.childNodes);
      el.innerHTML = '';
      nodes.forEach(function (n) {
        if (n.nodeType === 3) {
          n.textContent.split(/(\s+)/).forEach(function (chunk) {
            if (!chunk.trim()) { el.appendChild(document.createTextNode(chunk)); return; }
            var w = document.createElement('span'); w.className = 'word-wrap';
            w.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom;';
            var inner = document.createElement('span'); inner.className = 'word';
            inner.style.cssText = 'display:inline-block;'; inner.textContent = chunk;
            w.appendChild(inner); el.appendChild(w);
          });
        } else if (n.nodeType === 1) {
          var tag = n.cloneNode(false);
          n.textContent.split(/(\s+)/).forEach(function (chunk) {
            if (!chunk.trim()) { tag.appendChild(document.createTextNode(chunk)); return; }
            var w = document.createElement('span'); w.className = 'word-wrap';
            w.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom;';
            var inner = document.createElement('span'); inner.className = 'word';
            inner.style.cssText = 'display:inline-block;'; inner.textContent = chunk;
            w.appendChild(inner); tag.appendChild(w);
          });
          el.appendChild(tag); el.appendChild(document.createTextNode(' '));
        }
      });
    });
  }

  /* ── SPOTLIGHT ─────────────────── */
  var spot = document.createElement('div');
  Object.assign(spot.style, { position: 'fixed', inset: '0', pointerEvents: 'none', zIndex: '2' });
  document.body.appendChild(spot);
  document.addEventListener('mousemove', function (e) {
    spot.style.background = 'radial-gradient(circle 180px at ' + e.clientX + 'px ' + e.clientY + 'px, rgba(124,58,237,0.055) 0%, transparent 70%)';
  });

  /* ── MOUSE BG GLOW ─────────────── */
  var bgGlow = document.getElementById('bgGlow');
  var glowRaf;
  document.addEventListener('mousemove', function (e) {
    cancelAnimationFrame(glowRaf);
    glowRaf = requestAnimationFrame(function () {
      var x = (e.clientX / window.innerWidth) * 100;
      var y = (e.clientY / window.innerHeight) * 100;
      bgGlow.style.background =
        'radial-gradient(ellipse 55% 50% at ' + (44 + (x - 50) * .18) + '% ' + (40 + (y - 50) * .16) + '%, rgba(76,29,149,.22) 0%, transparent 65%),' +
        'radial-gradient(ellipse 28% 28% at ' + (70 + (x - 50) * .1) + '% ' + (28 + (y - 50) * .1) + '%, rgba(124,58,237,.1) 0%, transparent 55%)';
    });
  });

  /* ── NAVBAR SCROLL ─────────────── */
  var navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ── MOBILE MENU ───────────────── */
  var burger = document.getElementById('navBurger');
  var mMenu = document.getElementById('mobileMenu');
  burger.addEventListener('click', function () { mMenu.classList.toggle('open'); });

  /* ── SMOOTH SCROLL ─────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* ── PROJECT MODAL ─────────────── */
  var overlay = document.getElementById('modalOverlay');
  var modalClose = document.getElementById('modalClose');

  function openModal(card) {
    document.getElementById('modalTitle').textContent = card.dataset.title || '';
    document.getElementById('modalDesc').textContent = card.dataset.desc || '';
    var tagsEl = document.getElementById('modalTags');
    tagsEl.innerHTML = '';
    (card.dataset.tags || '').split(',').forEach(function (t) {
      var s = document.createElement('span'); s.textContent = t.trim(); tagsEl.appendChild(s);
    });
    var img = document.getElementById('modalImg'), ph = document.getElementById('modalPlaceholder');
    if (card.dataset.img && card.dataset.img.trim()) {
      img.src = card.dataset.img; img.style.display = 'block'; ph.style.display = 'none';
    } else { img.style.display = 'none'; ph.style.display = 'flex'; }
    var links = document.getElementById('modalLinks'); links.innerHTML = '';
    if (card.dataset.live && card.dataset.live !== '#') {
      var a = document.createElement('a'); a.href = card.dataset.live; a.target = '_blank';
      a.className = 'modal-btn modal-btn-live';
      a.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg> Live Demo';
      links.appendChild(a);
    }
    if (card.dataset.github && card.dataset.github !== '#') {
      var b = document.createElement('a'); b.href = card.dataset.github; b.target = '_blank';
      b.className = 'modal-btn modal-btn-code';
      b.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg> View Code';
      links.appendChild(b);
    }
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { overlay.classList.remove('open'); document.body.style.overflow = ''; }

  document.querySelectorAll('.project-card').forEach(function (c) {
    c.addEventListener('click', function () { openModal(c); });
  });
  modalClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  /* ── CONTACT FORM ──────────────── */
  if (typeof emailjs !== 'undefined') emailjs.init(EJS_KEY);

  var cfBtn = document.getElementById('cfBtn');
  var cfText = document.getElementById('cfBtnText');
  var cfSpin = document.getElementById('cfSpinner');
  var cfArrow = document.getElementById('cfBtnArrow');
  var cfStatus = document.getElementById('cfStatus');

  function showStatus(type, msg) {
    cfStatus.className = 'cf-status ' + type;
    cfStatus.textContent = msg;
    setTimeout(function () { cfStatus.className = 'cf-status'; cfStatus.textContent = ''; }, 5500);
  }

  cfBtn && cfBtn.addEventListener('click', async function () {
    var name = document.getElementById('cfName').value.trim();
    var email = document.getElementById('cfEmail').value.trim();
    var subject = document.getElementById('cfSubject').value.trim();
    var message = document.getElementById('cfMessage').value.trim();

    if (!name) { showStatus('error', 'Please enter your name.'); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showStatus('error', 'Please enter a valid email.'); return; }
    if (!message) { showStatus('error', 'Please enter a message.'); return; }

    if (EJS_KEY === 'YOUR_PUBLIC_KEY') {
      showStatus('error', 'EmailJS not configured yet — see script.js line 1 for setup instructions.');
      return;
    }

    cfBtn.disabled = true;
    cfText.style.display = 'none';
    cfArrow.style.display = 'none';
    cfSpin.style.display = 'flex';

    try {
      await emailjs.send(EJS_SERVICE, EJS_TEMPLATE, {
        from_name: name, from_email: email,
        subject: subject || 'Portfolio Contact',
        message: message, reply_to: email,
        to_email: 'fasihsami0806@gmail.com'
      });
      showStatus('success', 'Message sent! I will get back to you within 24 hours.');
      ['cfName', 'cfEmail', 'cfSubject', 'cfMessage'].forEach(function (id) {
        document.getElementById(id).value = '';
      });
    } catch (err) {
      showStatus('error', 'Failed to send. Please email me directly: fasihsami0806@gmail.com');
    } finally {
      cfBtn.disabled = false;
      cfText.style.display = 'inline';
      cfArrow.style.display = 'inline';
      cfSpin.style.display = 'none';
    }
  });

  /* ── LOAD GSAP ─────────────────── */
  function loadSrc(src, cb) {
    var s = document.createElement('script'); s.src = src; s.onload = cb;
    document.head.appendChild(s);
  }
  loadSrc('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js', function () {
    loadSrc('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js', function () {
      addMarquee();
      runGSAP();
    });
  });

}); /* end DOMContentLoaded */

/* ── MOBILE MENU CLOSE (global) ── */
function closeMobileMenu() {
  var m = document.getElementById('mobileMenu');
  if (m) m.classList.remove('open');
}

/* ════════════════════════════════════
   MARQUEE
════════════════════════════════════ */
function addMarquee() {
  var strip = document.createElement('div');
  strip.style.cssText = 'overflow:hidden;padding:14px 0;border-top:1px solid rgba(255,255,255,0.05);border-bottom:1px solid rgba(255,255,255,0.05);background:rgba(255,255,255,0.015);position:relative;z-index:1;';
  var items = ['Frontend Dev', 'WordPress', 'Shopify', 'HTML5 & CSS3', 'JavaScript', 'Next.js', 'PHP', 'GoHighLevel', 'UI/UX Design', 'CMS Expert', 'Responsive Design', 'SEO Ready'];
  var track = document.createElement('div');
  track.style.cssText = 'display:flex;width:max-content;';
  var mk = function () {
    return items.map(function (t) {
      return '<span style="font-family:Syne,sans-serif;font-size:11.5px;font-weight:700;letter-spacing:2.2px;text-transform:uppercase;color:rgba(167,139,250,.38);padding:0 26px;display:inline-flex;align-items:center;gap:9px;"><span style="width:4px;height:4px;border-radius:50%;background:#7c3aed;flex-shrink:0;"></span>' + t + '</span>';
    }).join('');
  };
  track.innerHTML = mk() + mk() + mk();
  strip.appendChild(track);
  var proj = document.getElementById('projects');
  proj.parentNode.insertBefore(strip, proj);
  gsap.to(track, {
    x: function () { return -(track.scrollWidth / 3); },
    duration: 24, ease: 'none', repeat: -1,
    modifiers: { x: gsap.utils.unitize(function (x) { return parseFloat(x) % (track.scrollWidth / 3); }) }
  });
}

/* ════════════════════════════════════
   GSAP ANIMATIONS
════════════════════════════════════ */
function runGSAP() {
  gsap.registerPlugin(ScrollTrigger);

  /* ── NAVBAR ── */
  gsap.set('.navbar', { y: -65, opacity: 0 });
  gsap.to('.navbar', { y: 0, opacity: 1, duration: .9, ease: 'power4.out', delay: .6 });
  gsap.from('.nav-links li', { opacity: 0, y: -10, stagger: .07, duration: .5, ease: 'power2.out', delay: 1 });
  gsap.from('.btn-hire', { opacity: 0, scale: .75, duration: .55, ease: 'back.out(2)', delay: 1.35 });

  /* ── HERO ── */
  gsap.set(['#heroBadge', '#heroTitle', '#heroDesc', '#heroBtns', '#heroStats'], { opacity: 0 });
  gsap.set('#heroBadge', { y: 18 });
  gsap.set('#heroTitle', { y: 38 });
  gsap.set('#heroDesc', { y: 22 });
  gsap.set('#heroBtns', { y: 16 });
  gsap.set('#heroStats', { y: 14 });

  var line1 = document.getElementById('titleLine1');
  var scrbl = new Scramble(line1);

  var heroTl = gsap.timeline({ delay: .85 });
  heroTl
    .to('#heroBadge', { opacity: 1, y: 0, duration: .65, ease: 'power3.out' })
    .add(function () { scrbl.go('Frontend &'); }, '-=.1')
    .to('#heroTitle', { opacity: 1, y: 0, duration: .8, ease: 'power4.out' }, '-=.5')
    .to('#heroDesc', { opacity: 1, y: 0, duration: .7, ease: 'power3.out' }, '-=.45')
    .to('#heroBtns', { opacity: 1, y: 0, duration: .65, ease: 'power3.out' }, '-=.45')
    .to('#heroStats', { opacity: 1, y: 0, duration: .6, ease: 'power3.out' }, '-=.4');

  gsap.set('#heroFloats .float-pill', { opacity: 0, x: 30 });
  gsap.to('#heroFloats .float-pill', { opacity: 1, x: 0, duration: .6, ease: 'power3.out', stagger: .1, delay: 1.8 });
  gsap.from('#scrollHint', { opacity: 0, y: 10, duration: .8, ease: 'power2.out', delay: 2.2 });

  /* ── helper ── */
  function secAnim(secId, headingSel) {
    splitWords(headingSel);
    ScrollTrigger.create({
      trigger: '#' + secId, start: 'top 78%', once: true, onEnter: function () {
        gsap.from('#' + secId + ' .section-eyebrow', { opacity: 0, x: -28, duration: .6, ease: 'power3.out' });
        gsap.from(headingSel + ' .word', { opacity: 0, y: '110%', rotationX: -60, duration: .7, ease: 'power4.out', stagger: .09, delay: .1, transformOrigin: '50% 100%' });
      }
    });
  }

  /* ── ABOUT ── */
  secAnim('about', '#about .section-title');
  ScrollTrigger.create({
    trigger: '#about', start: 'top 76%', once: true, onEnter: function () {
      gsap.from('.about-left p, .about-list li', { opacity: 0, y: 24, duration: .65, ease: 'power3.out', stagger: .1, delay: .25 });
      gsap.from('.about-cta', { opacity: 0, y: 16, scale: .95, duration: .55, ease: 'back.out(1.6)', delay: .6 });
    }
  });
  gsap.set('.stat-card', { opacity: 0, rotationY: -85, transformPerspective: 600, transformOrigin: 'left center' });
  ScrollTrigger.create({
    trigger: '.stats-grid', start: 'top 80%', once: true, onEnter: function () {
      gsap.to('.stat-card', { opacity: 1, rotationY: 0, duration: .72, ease: 'power3.out', stagger: .14 });
      document.querySelectorAll('.stat-num').forEach(function (el) {
        var tgt = parseInt(el.dataset.target), suf = el.dataset.suffix || '+';
        if (isNaN(tgt)) return;
        var obj = { v: 0 };
        gsap.to(obj, { v: tgt, duration: 2.2, ease: 'power2.out', delay: .25, onUpdate: function () { el.textContent = Math.round(obj.v) + suf; } });
      });
    }
  });

  /* ── PROJECTS ── */
  secAnim('projects', '#projects .section-title');
  gsap.set('.project-card', { opacity: 0, y: 55, scale: .95 });
  ScrollTrigger.create({
    trigger: '.projects-grid', start: 'top 80%', once: true, onEnter: function () {
      gsap.to('.project-card', { opacity: 1, y: 0, scale: 1, duration: .72, ease: 'power3.out', stagger: { amount: .4, grid: [2, 2], from: 'start' } });
    }
  });
  document.querySelectorAll('.project-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      gsap.to(card, { rotationY: dx * 7, rotationX: -dy * 7, scale: 1.02, transformPerspective: 900, duration: .3, ease: 'power2.out' });
    });
    card.addEventListener('mouseleave', function () {
      gsap.to(card, { rotationY: 0, rotationX: 0, scale: 1, duration: .6, ease: 'elastic.out(1,.55)' });
    });
  });

  /* ── SKILLS ── */
  secAnim('skills', '#skills .section-title');
  gsap.set('.skill-card', { opacity: 0, y: 26, scale: .88 });
  ScrollTrigger.create({
    trigger: '.skills-grid', start: 'top 82%', once: true, onEnter: function () {
      gsap.to('.skill-card', { opacity: 1, y: 0, scale: 1, duration: .5, ease: 'back.out(1.8)', stagger: .07 });
      gsap.from('.skill-icon', { rotation: -180, scale: 0, duration: .6, ease: 'back.out(2.2)', stagger: .07, delay: .05 });
    }
  });
  document.querySelectorAll('.skill-card').forEach(function (c) {
    c.addEventListener('mouseenter', function () { gsap.to(c.querySelector('.skill-icon'), { rotation: 12, scale: 1.18, duration: .28, ease: 'power2.out' }); });
    c.addEventListener('mouseleave', function () { gsap.to(c.querySelector('.skill-icon'), { rotation: 0, scale: 1, duration: .4, ease: 'elastic.out(1,.5)' }); });
  });

  /* ── SERVICES ── */
  secAnim('services', '#services .section-title');
  gsap.set('.service-card', { opacity: 0, y: 44 });
  ScrollTrigger.create({
    trigger: '.services-grid', start: 'top 80%', once: true, onEnter: function () {
      gsap.to('.service-card', { opacity: 1, y: 0, duration: .68, ease: 'power3.out', stagger: .13 });
      gsap.from('.svc-icon', { scale: 0, rotation: 28, duration: .55, ease: 'back.out(2)', stagger: .13, delay: .12 });
    }
  });
  document.querySelectorAll('.service-card').forEach(function (c) {
    c.addEventListener('mouseenter', function () { gsap.to(c.querySelector('.svc-icon'), { y: -5, scale: 1.1, duration: .28, ease: 'power2.out' }); });
    c.addEventListener('mouseleave', function () { gsap.to(c.querySelector('.svc-icon'), { y: 0, scale: 1, duration: .4, ease: 'elastic.out(1,.5)' }); });
  });

  /* ── CONTACT ── */
  secAnim('contact', '#contact .section-title');
  ScrollTrigger.create({
    trigger: '#contact', start: 'top 85%', once: true, onEnter: function () {
      gsap.fromTo('.contact-form-box', { opacity: 0, x: -45 }, { opacity: 1, x: 0, duration: .8, ease: 'power3.out', delay: .2 });
      gsap.fromTo('.contact-info-box .ci-card, .ci-socials, .ci-available', { opacity: 0, x: 35 }, { opacity: 1, x: 0, duration: .65, ease: 'power3.out', stagger: .1, delay: .3 });
      gsap.fromTo('.cf-input', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .45, ease: 'power2.out', stagger: .08, delay: .4 });
      gsap.fromTo('.cf-submit', { opacity: 0, y: 12, scale: .96 }, { opacity: 1, y: 0, scale: 1, duration: .55, ease: 'back.out(1.6)', delay: .65 });
    }
  });

  /* ── FOOTER ── */
  gsap.from('.footer', { scrollTrigger: { trigger: '.footer', start: 'top 95%' }, opacity: 0, y: 18, duration: .65, ease: 'power2.out' });

  /* ── PARALLAX ── */
  gsap.to('.bg-glow', { scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 2.5 }, y: 130, ease: 'none' });

  /* ── MAGNETIC BUTTONS ── */
  document.querySelectorAll('.btn-primary, .btn-outline, .btn-hire, .cf-submit').forEach(function (btn) {
    btn.addEventListener('mousemove', function (e) {
      var r = btn.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2);
      var dy = e.clientY - (r.top + r.height / 2);
      gsap.to(btn, { x: dx * .22, y: dy * .22, duration: .28, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', function () {
      gsap.to(btn, { x: 0, y: 0, duration: .65, ease: 'elastic.out(1.2,.5)' });
    });
  });

  /* ── LOGO GLITCH ── */
  var logo = document.querySelector('.logo');
  if (logo) {
    logo.addEventListener('mouseenter', function () {
      var tl = gsap.timeline();
      tl.to(logo, { skewX: 10, duration: .07 })
        .to(logo, { skewX: -8, duration: .07 })
        .to(logo, { skewX: 5, duration: .06 })
        .to(logo, { skewX: 0, duration: .1 });
    });
  }

  /* ── SCROLL HINT HIDE ── */
  ScrollTrigger.create({
    trigger: '#about', start: 'top 90%',
    onEnter: function () { gsap.to('#scrollHint', { opacity: 0, y: 8, duration: .4 }); }
  });
}

/* ── SCRAMBLE (global for GSAP) ── */
function Scramble(el) {
  this.el = el;
  this.chars = '!<>-_\\/[]{}=+*^?#ABCDabcd0123456789';
  this.run = this.run.bind(this);
}
Scramble.prototype.go = function (txt) {
  var self = this, old = this.el.innerText, len = Math.max(old.length, txt.length);
  var p = new Promise(function (r) { self.done = r; });
  self.q = []; self.f = 0;
  for (var i = 0; i < len; i++) {
    var s = Math.floor(Math.random() * 14), e = s + Math.floor(Math.random() * 14);
    self.q.push({ from: old[i] || '', to: txt[i] || '', s: s, e: e });
  }
  cancelAnimationFrame(self.raf); self.run(); return p;
};
Scramble.prototype.run = function () {
  var self = this, out = '', done = 0;
  for (var i = 0; i < self.q.length; i++) {
    var item = self.q[i];
    if (self.f >= item.e) { done++; out += item.to; }
    else if (self.f >= item.s) {
      if (!item.ch || Math.random() < .3) {
        item.ch = self.chars[Math.floor(Math.random() * self.chars.length)];
      }
      out += '<span style="color:#a78bfa;opacity:.65">' + item.ch + '</span>';
    } else { out += item.from; }
  }
  self.el.innerHTML = out;
  if (done === self.q.length) { self.done(); }
  else { self.raf = requestAnimationFrame(self.run); self.f++; }
};

function splitWords(sel) {
  document.querySelectorAll(sel).forEach(function (el) {
    var nodes = Array.from(el.childNodes); el.innerHTML = '';
    nodes.forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (chunk) {
          if (!chunk.trim()) { el.appendChild(document.createTextNode(chunk)); return; }
          var w = document.createElement('span'); w.className = 'word-wrap';
          w.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom;';
          var inner = document.createElement('span'); inner.className = 'word';
          inner.style.cssText = 'display:inline-block;'; inner.textContent = chunk;
          w.appendChild(inner); el.appendChild(w);
        });
      } else if (n.nodeType === 1) {
        var tag = n.cloneNode(false);
        n.textContent.split(/(\s+)/).forEach(function (chunk) {
          if (!chunk.trim()) { tag.appendChild(document.createTextNode(chunk)); return; }
          var w = document.createElement('span'); w.className = 'word-wrap';
          w.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom;';
          var inner = document.createElement('span'); inner.className = 'word';
          inner.style.cssText = 'display:inline-block;'; inner.textContent = chunk;
          w.appendChild(inner); tag.appendChild(w);
        });
        el.appendChild(tag); el.appendChild(document.createTextNode(' '));
      }
    });
  });
}