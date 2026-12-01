const menuToggle=document.getElementById('menuToggle');const nav=document.getElementById('nav');menuToggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.textContent='☰'}));document.getElementById('year').textContent=new Date().getFullYear();const progress=document.getElementById('progress');window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%'});const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

/* Theme switch */
const themeToggle=document.getElementById('themeToggle');
const savedTheme=localStorage.getItem('portfolio-theme')||'dark';
document.documentElement.dataset.theme=savedTheme;
function updateThemeButton(){themeToggle.textContent=document.documentElement.dataset.theme==='dark'?'☀ Light':'☾ Dark'}
updateThemeButton();
themeToggle.addEventListener('click',()=>{
 const next=document.documentElement.dataset.theme==='dark'?'light':'dark';
 document.documentElement.dataset.theme=next;
 localStorage.setItem('portfolio-theme',next);
 updateThemeButton();
});
/* Indonesian / English language switch */
const languageToggle=document.getElementById('languageToggle');
const translations={
 en:{
  nav:['Home','About','Skills','Projects','Contact ↗'],
  eyebrow:'AVAILABLE TO LEARN & CREATE',hello:"HELLO, I'M",
  desc:'A student exploring the world of <strong>web development</strong> and <strong>game creation</strong>. Turning curiosity into digital experiences, one project at a time.',
  explore:'Explore my work <span>↗</span>',connect:"Let's connect",
  aboutLabel:'01 / ABOUT ME',aboutTitle:'Curious by nature.<br><span>Builder by passion.</span>',
  aboutText:"I'm a student at <strong>SMKN 2 Banjarmasin</strong>, studying Pengembangan Perangkat Lunak dan Gim (PPLG). I enjoy learning how websites work, experimenting with code, and exploring how interactive ideas become real products.",
  skillsLabel:'02 / WHAT I\'M LEARNING',skillsTitle:'My current <span>toolkit.</span>',
  projectsLabel:'03 / SELECTED WORK',projectsTitle:"Things I've <span>worked on.</span>",
  journeyLabel:'04 / MY JOURNEY',contactLabel:'05 / GET IN TOUCH',
  contactTitle:"Let's make<br><span>something cool.</span>",send:'Send me an email <span>↗</span>'
 },
 id:{
  nav:['Beranda','Tentang','Keahlian','Proyek','Kontak ↗'],
  eyebrow:'SIAP BELAJAR & BERKARYA',hello:'HALO, SAYA',
  desc:'Seorang pelajar yang sedang menjelajahi dunia <strong>pengembangan web</strong> dan <strong>pembuatan game</strong>. Mengubah rasa ingin tahu menjadi pengalaman digital, satu proyek demi satu.',
  explore:'Lihat karya saya <span>↗</span>',connect:'Mari terhubung',
  aboutLabel:'01 / TENTANG SAYA',aboutTitle:'Selalu ingin tahu.<br><span>Senang berkarya.</span>',
  aboutText:'Saya adalah pelajar di <strong>SMKN 2 Banjarmasin</strong>, jurusan Pengembangan Perangkat Lunak dan Gim (PPLG). Saya senang mempelajari cara kerja website, bereksperimen dengan kode, dan membuat ide interaktif menjadi produk nyata.',
  skillsLabel:'02 / YANG SEDANG DIPELAJARI',skillsTitle:'Perangkat <span>yang saya pelajari.</span>',
  projectsLabel:'03 / KARYA PILIHAN',projectsTitle:'Hal yang sudah <span>saya kerjakan.</span>',
  journeyLabel:'04 / PERJALANAN SAYA',contactLabel:'05 / HUBUNGI SAYA',
  contactTitle:'Mari buat<br><span>sesuatu yang keren.</span>',send:'Kirim email <span>↗</span>'
 }
};
let currentLanguage=localStorage.getItem('portfolio-language')||'en';
function setLanguage(lang){
 currentLanguage=lang;const t=translations[lang];document.documentElement.lang=lang;
 const links=document.querySelectorAll('#nav>a');t.nav.forEach((v,i)=>{if(links[i])links[i].textContent=v});
 document.querySelector('.eyebrow').textContent=t.eyebrow;
 document.querySelector('.hero-kicker').textContent=t.hello;
 document.querySelector('.hero-desc').innerHTML=t.desc;
 document.querySelector('.hero-actions .primary').innerHTML=t.explore;
 document.querySelector('.hero-actions .ghost').textContent=t.connect;
 document.querySelector('#about .section-label>span:first-child').textContent=t.aboutLabel;
 document.querySelector('#about .section-title').innerHTML=t.aboutTitle;
 document.querySelector('#about .about-text p').innerHTML=t.aboutText;
 document.querySelector('#skills .section-label>span:first-child').textContent=t.skillsLabel;
 document.querySelector('#skills .section-title').innerHTML=t.skillsTitle;
 document.querySelector('#projects .section-label>span:first-child').textContent=t.projectsLabel;
 document.querySelector('#projects .section-title').innerHTML=t.projectsTitle;
 document.querySelector('#journey .section-label>span:first-child').textContent=t.journeyLabel;
 document.querySelector('#contact .section-label>span:first-child').textContent=t.contactLabel;
 document.querySelector('.contact-content h2').innerHTML=t.contactTitle;
 document.querySelector('.contact-content .button').innerHTML=t.send;
 languageToggle.textContent=lang==='en'?'EN / ID':'ID / EN';
 localStorage.setItem('portfolio-language',lang);
}
setLanguage(currentLanguage);
languageToggle.addEventListener('click',()=>setLanguage(currentLanguage==='en'?'id':'en'));
