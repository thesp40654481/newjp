// main.js - SPA routing, UI interactions, guestbook local fallback

/* ── SPA Routing Logic ── */
const pages = document.querySelectorAll('.page-section');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-link, .hero-actions a, .nav-logo');

function switchPage(hash) {
  if (!hash || hash === '#') hash = '#home';
  
  // 모든 페이지 숨기기
  pages.forEach(p => p.classList.remove('active'));
  
  // 타겟 페이지 보이기
  const target = document.querySelector(hash);
  if (target) {
    target.classList.add('active');
    window.scrollTo(0, 0);
  } else {
    document.getElementById('home').classList.add('active');
  }

  // 네비게이션 활성화 표시
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === hash) {
      a.style.color = 'var(--text)';
    } else {
      a.style.color = '';
    }
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    if (link.getAttribute('target') === '_blank') return;
    
    e.preventDefault();
    const hash = link.getAttribute('href');
    history.pushState(null, '', hash);
    switchPage(hash);
    
    document.getElementById('mobileMenu').classList.remove('open');
  });
});

window.addEventListener('popstate', () => {
  switchPage(location.hash);
});

// 초기 로드 시 라우팅
switchPage(location.hash);

/* ── Navbar style ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

/* ── Mobile menu ── */
const menuBtn  = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

/* ── Intersection Observer: reveal elements ── */
const reveals = document.querySelectorAll('.container > *, .tip-card, .city-img-card, .city-content, .contact-card, .info-item');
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
    name,
    msg,
    date: new Date().toLocaleDateString('ko-KR', { year:'numeric', month:'long', day:'numeric' })
  });
  localStorage.setItem('guestbook_msgs', JSON.stringify(msgs));
  form.reset();
  loadMessages();
  listEl.scrollTop = 0;
});

loadMessages();
