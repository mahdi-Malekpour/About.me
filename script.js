const year = document.getElementById('year');
year.textContent = new Date().getFullYear();
const langToggle = document.getElementById('langToggle');
let language = 'fa';
langToggle.addEventListener('click', () => {
  language = language === 'fa' ? 'en' : 'fa';
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
  document.body.classList.toggle('en', language === 'en');
  document.querySelectorAll('[data-fa][data-en]').forEach(el => { el.textContent = el.dataset[language]; });
  langToggle.textContent = language === 'fa' ? 'EN' : 'FA';
});
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
document.querySelectorAll('.certificate-card').forEach(card => {
  card.addEventListener('click', () => {
    const path = card.dataset.image;
    const img = new Image();
    img.onload = () => { lightboxImage.src = path; lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden','false'); };
    img.onerror = () => { alert(language === 'fa' ? 'هنوز تصویر این مدرک اضافه نشده است. تصویر را در پوشه assets/certificates قرار بده.' : 'This certificate image has not been added yet. Place it in assets/certificates.'); };
    img.src = path;
  });
});
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImage.removeAttribute('src');}
document.getElementById('lightboxClose').addEventListener('click',closeLightbox);
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
