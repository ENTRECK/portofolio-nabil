// Navigation menu
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }));
}

// Footer year and scroll progress
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
const progress = document.getElementById('progress');
window.addEventListener('scroll', () => {
  if (!progress) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + '%';
});

// Reveal animations
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
}

// Theme switch
const themeToggle = document.getElementById('themeToggle');
const validThemes = ['dark', 'light'];
let theme = localStorage.getItem('portfolio-theme');
if (!validThemes.includes(theme)) theme = 'dark';
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☀ Terang' : '☾ Gelap';
    themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = theme === 'light' ? '#f4f7fc' : '#080d1b';
}
applyTheme();
if (themeToggle) themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('portfolio-theme', theme);
  applyTheme();
});

// Language switch
const languageToggle = document.getElementById('languageToggle');
const translations = {
  en: {
    nav: ['Home', 'About', 'Skills', 'Projects', 'Contact ↗'],
    eyebrow: 'AVAILABLE TO LEARN & CREATE', hello: "HELLO, I'M",
    desc: 'A student exploring the world of <strong>web development</strong> and <strong>game creation</strong>. Turning curiosity into digital experiences, one project at a time.',
    explore: 'Explore my work <span>↗</span>', connect: "Let's connect",
    aboutLabel: '01 / ABOUT ME', aboutTitle: 'Curious by nature.<br><span>Builder by passion.</span>',
    aboutText: "I'm a student at <strong>SMKN 2 Banjarmasin</strong>, studying Pengembangan Perangkat Lunak dan Gim (PPLG). I enjoy learning how websites work, experimenting with code, and exploring how interactive ideas become real products.",
    aboutText2: "I'm at the beginning of my journey, building skills step by step and documenting every project along the way.",
    skillsLabel: "02 / WHAT I'M LEARNING", skillsTitle: 'My current <span>toolkit.</span>', skillsIntro: "Skills grow through practice. Here's what I'm currently exploring.",
    projectsLabel: '03 / SELECTED WORK', projectsTitle: "Things I've <span>worked on.</span>", projectsIntro: 'A few learning projects and experiments. More coming soon.',
    journeyLabel: '04 / MY JOURNEY', contactLabel: '05 / GET IN TOUCH',
    contactEyebrow: 'HAVE AN IDEA OR JUST WANT TO SAY HI?', contactTitle: "Let's make<br><span>something cool.</span>",
    contactDesc: "I'm always open to learning, sharing ideas, and connecting with other creative minds.",
    send: 'Send me an email <span>↗</span>'
  },
  id: {
    nav: ['Beranda', 'Tentang', 'Keahlian', 'Proyek', 'Kontak ↗'],
    eyebrow: 'SIAP BELAJAR & BERKARYA', hello: 'HALO, SAYA',
    desc: 'Pelajar yang sedang menjelajahi dunia <strong>pengembangan web</strong> dan <strong>pembuatan game</strong>. Mengubah rasa ingin tahu menjadi pengalaman digital, satu proyek demi satu.',
    explore: 'Lihat karya saya <span>↗</span>', connect: 'Mari terhubung',
    aboutLabel: '01 / TENTANG SAYA', aboutTitle: 'Selalu ingin tahu.<br><span>Senang berkarya.</span>',
    aboutText: 'Saya adalah pelajar di <strong>SMKN 2 Banjarmasin</strong>, jurusan Pengembangan Perangkat Lunak dan Gim (PPLG). Saya senang mempelajari cara kerja website, bereksperimen dengan kode, dan mengembangkan ide interaktif menjadi produk nyata.',
    aboutText2: 'Saya sedang memulai perjalanan belajar, mengembangkan kemampuan selangkah demi selangkah, dan mendokumentasikan setiap proyek.',
    skillsLabel: '02 / YANG SEDANG DIPELAJARI', skillsTitle: 'Keahlian <span>yang sedang dipelajari.</span>', skillsIntro: 'Kemampuan berkembang melalui latihan. Inilah hal-hal yang sedang saya pelajari.',
    projectsLabel: '03 / PROYEK PILIHAN', projectsTitle: 'Hal yang sudah <span>saya kerjakan.</span>', projectsIntro: 'Beberapa proyek latihan dan eksperimen. Akan ada lebih banyak lagi.',
    journeyLabel: '04 / PERJALANAN SAYA', contactLabel: '05 / HUBUNGI SAYA',
    contactEyebrow: 'PUNYA IDE ATAU INGIN MENYAPA?',
    contactTitle: 'Mari buat<br><span>sesuatu yang keren.</span>',
    contactDesc: 'Saya selalu terbuka untuk belajar, berbagi ide, dan terhubung dengan orang-orang kreatif.',
    send: 'Kirim email <span>↗</span>'
  }
};
const originalText = new Map();
function setText(selector, value, html = false) {
  const element = document.querySelector(selector);
  if (!element) return;
  if (!originalText.has(selector)) originalText.set(selector, element.innerHTML);
  if (html) element.innerHTML = value;
  else element.textContent = value;
}
function setLanguage(lang) {
  const t = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  const links = document.querySelectorAll('#nav > a');
  t.nav.forEach((value, index) => { if (links[index]) links[index].textContent = value; });
  setText('.hero .eyebrow', t.eyebrow);
  setText('.hero-kicker', t.hello);
  setText('.hero-desc', t.desc, true);
  setText('.hero-actions .primary', t.explore, true);
  setText('.hero-actions .ghost', t.connect);
  setText('#about .section-label > span:first-child', t.aboutLabel);
  setText('#about .section-title', t.aboutTitle, true);
  setText('#about .about-text p:nth-child(1)', t.aboutText, true);
  setText('#about .about-text p:nth-child(2)', t.aboutText2);
  setText('#skills .section-label > span:first-child', t.skillsLabel);
  setText('#skills .section-title', t.skillsTitle, true);
  setText('#skills .section-heading > p', t.skillsIntro);
  setText('#projects .section-label > span:first-child', t.projectsLabel);
  setText('#projects .section-title', t.projectsTitle, true);
  setText('#projects .section-heading > p', t.projectsIntro);
  setText('#journey .section-label > span:first-child', t.journeyLabel);
  setText('#contact .section-label > span:first-child', t.contactLabel);
  setText('.contact-content .eyebrow', t.contactEyebrow);
  setText('.contact-content h2', t.contactTitle, true);
  setText('.contact-desc', t.contactDesc);
  setText('.contact-content .button', t.send, true);
  if (languageToggle) {
    languageToggle.textContent = lang === 'en' ? 'EN / ID' : 'ID / EN';
    languageToggle.setAttribute('aria-label', lang === 'en' ? 'Switch to Indonesian' : 'Switch to English');
    languageToggle.setAttribute('aria-pressed', String(lang === 'id'));
  }
  localStorage.setItem('portfolio-language', lang);
}
let language = localStorage.getItem('portfolio-language');
if (!['id', 'en'].includes(language)) language = 'en';
setLanguage(language);
if (languageToggle) languageToggle.addEventListener('click', () => {
  language = language === 'en' ? 'id' : 'en';
  setLanguage(language);
});
