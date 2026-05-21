// main.js - SPA routing, UI interactions, guestbook local fallback

/* ── Intro Overlay ── */
window.addEventListener('load', () => {
  const intro = document.getElementById('introOverlay');
  if (intro) {
    setTimeout(() => {
      intro.classList.add('hidden');
      setTimeout(() => intro.remove(), 800);
    }, 2800);
  }
});

/* ── SPA Routing Logic ── */
const pages = document.querySelectorAll('.page-section');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-link, .hero-actions a, .nav-logo');

// foodRendered 플래그 — switchPage 보다 먼저 선언해야 함
let foodRendered = false;

function switchPage(hash) {
  if (!hash || hash === '#') hash = '#home';

  pages.forEach(p => p.classList.remove('active'));

  const target = document.querySelector(hash);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  } else {
    document.getElementById('home').classList.add('active');
  }

  // 네비게이션 활성화 표시
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === hash ? 'var(--text)' : '';
  });

  // 하단 모바일 네비 동기화
  document.querySelectorAll('.mbn-item').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-page') === hash);
  });

  // 도쿄 맛집 탭: 최초 1회 렌더링
  if (hash === '#tokyo' && !foodRendered
      && typeof renderFoodGuide === 'function'
      && typeof TOKYO_FOOD !== 'undefined') {
    renderFoodGuide('tokyo-food', TOKYO_FOOD);
    foodRendered = true;
  }
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.getAttribute('target') === '_blank') return;
    e.preventDefault();
    const hash = link.getAttribute('href');
    history.pushState(null, '', hash);
    switchPage(hash);
    const mm = document.getElementById('mobileMenu');
    if (mm) mm.classList.remove('open');
  });
});

window.addEventListener('popstate', () => switchPage(location.hash));

// 초기 로드 시 라우팅
switchPage(location.hash);

/* ── Navbar style ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* ── Tab Logic ── */
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const menu = btn.closest('.tab-menu');
    menu.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const section = btn.closest('.container');
    section.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));

    const targetId = btn.getAttribute('data-tab');
    const targetEl = document.getElementById(targetId);
    if (targetEl) targetEl.classList.add('active');

    // 도쿄 맛집 탭 클릭 시 렌더링
    if (targetId === 'tokyo-food' && !foodRendered
        && typeof renderFoodGuide === 'function'
        && typeof TOKYO_FOOD !== 'undefined') {
      renderFoodGuide('tokyo-food', TOKYO_FOOD);
      foodRendered = true;
    }
  });
});

/* ── Mobile menu ── */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
if (menuBtn) menuBtn.addEventListener('click', () => mobileMenu.classList.toggle('open'));

/* ── Mobile Bottom Nav Bar ── */
document.querySelectorAll('.mbn-item').forEach(btn => {
  btn.addEventListener('click', () => {
    const page = btn.getAttribute('data-page');
    history.pushState(null, '', page);
    switchPage(page);
  });
});

/* ── Intersection Observer: reveal elements ── */
const reveals = document.querySelectorAll('.container > *, .tip-card, .city-img-card, .city-content, .contact-card, .info-item, .district-item');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
reveals.forEach(el => {
  el.classList.add('reveal');
  io.observe(el);
});

/* ── Guestbook (local storage fallback) ── */
const listEl = document.getElementById('guestbookList');
const form   = document.getElementById('guestbookForm');

function loadMessages() {
  const msgs = JSON.parse(localStorage.getItem('guestbook_msgs') || '[]');
  if (msgs.length === 0) {
    listEl.innerHTML = '<div class="gb-loading">아직 메시지가 없습니다. 첫 번째로 남겨 보세요! 💬</div>';
    return;
  }
  listEl.innerHTML = msgs.slice().reverse().map(m => `
    <div class="gb-entry">
      <div class="gb-entry-header">
        <span class="gb-name">${escHtml(m.name)}</span>
        <span class="gb-date">${m.date}</span>
      </div>
      <p class="gb-msg">${escHtml(m.msg)}</p>
    </div>
  `).join('');
}

function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('gbName').value.trim();
  const msg  = document.getElementById('gbMsg').value.trim();
  if (!name || !msg) return;
  const msgs = JSON.parse(localStorage.getItem('guestbook_msgs') || '[]');
  msgs.push({
    name, msg,
    date: new Date().toLocaleDateString('ko-KR', { year:'numeric', month:'long', day:'numeric' })
  });
  localStorage.setItem('guestbook_msgs', JSON.stringify(msgs));
  form.reset();
  loadMessages();
  listEl.scrollTop = 0;
});

loadMessages();

/* ── Cursor Glow ── */
const cursorGlow = document.querySelector('.cursor-glow');
if (cursorGlow) {
  window.addEventListener('mousemove', (e) => {
    cursorGlow.style.opacity = '1';
    requestAnimationFrame(() => {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    });
  });
  window.addEventListener('mouseout', () => { cursorGlow.style.opacity = '0'; });
}

/* ── Scroll Progress & Hero Parallax ── */
const scrollProgress = document.querySelector('.scroll-progress');
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
  if (scrollProgress) {
    const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (total > 0) scrollProgress.style.width = `${(document.documentElement.scrollTop / total) * 100}%`;
  }
  if (hero && window.scrollY < window.innerHeight) {
    hero.style.backgroundPositionY = `${window.scrollY * 0.4}px`;
  }
});
