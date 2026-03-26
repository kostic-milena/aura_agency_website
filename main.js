gsap.registerPlugin(ScrollTrigger);

/* ── CURSOR ─────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

/* ── LOADER ─────────────────────────────────────── */
const loaderCount = document.getElementById('loader-count');
const loaderBar   = document.getElementById('loader-bar');
let count = 0;
const counter = setInterval(() => {
  count += Math.floor(Math.random() * 12) + 4;
  if (count >= 100) { count = 100; clearInterval(counter); }
  loaderCount.textContent = count;
  loaderBar.style.width = count + '%';
}, 60);

window.addEventListener('load', () => {
  setTimeout(() => {
    gsap.timeline()
      .to('#loader', { yPercent: -100, duration: 1, ease: 'power3.inOut' })
      .to('#main', { opacity: 1, duration: 0.4 }, '-=0.3')
      .from('.hero-title-line', {
        yPercent: 110, stagger: 0.12, duration: 1,
        ease: 'power4.out'
      }, '-=0.2')
      .to('#hero-eyebrow', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .to('#hero-desc', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.4')
      .to('#hero-scroll', { opacity: 1, duration: 0.5 }, '-=0.3')
      .to('#scroll-line', { scaleX: 1, duration: 0.8, ease: 'power2.out' }, '-=0.4');
  }, 800);
});

/* ── SMOOTH SCROLL (no Lenis dep) ───────────────── */
let scrollY = window.scrollY;
let targetY = scrollY;
let lerping = false;

function lerpScroll() {
  if (!lerping) return;
  scrollY += (targetY - scrollY) * 0.09;
  window.scrollTo(0, scrollY);
  if (Math.abs(targetY - scrollY) < 0.5) {
    scrollY = targetY;
    lerping = false;
  } else {
    requestAnimationFrame(lerpScroll);
  }
}

window.addEventListener('wheel', e => {
  e.preventDefault();
  targetY = Math.max(0, Math.min(document.body.scrollHeight - window.innerHeight, targetY + e.deltaY * 1.2));
  if (!lerping) { lerping = true; lerpScroll(); }
}, { passive: false });

window.addEventListener('scroll', () => { ScrollTrigger.update(); });

/* ── MARQUEE ────────────────────────────────────── */
const marq = document.getElementById('marquee');
let marqX = 0;
function animMarquee() {
  marqX -= 0.6;
  if (Math.abs(marqX) >= marq.scrollWidth / 2) marqX = 0;
  marq.style.transform = `translateX(${marqX}px)`;
  requestAnimationFrame(animMarquee);
}
animMarquee();

/* ── HERO BG PARALLAX ───────────────────────────── */
const heroBg = document.getElementById('hero-bg');
ScrollTrigger.create({
  trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true,
  onUpdate: self => {
    heroBg.style.transform = `scale(1.1) translateY(${self.progress * 15}%)`;
  }
});

/* ── PARALLAX BANNER ────────────────────────────── */
const pImg = document.getElementById('parallax-img');
ScrollTrigger.create({
  trigger: '.parallax-banner', start: 'top bottom', end: 'bottom top', scrub: true,
  onUpdate: self => {
    pImg.style.transform = `translateY(${(self.progress - 0.5) * -20}%)`;
  }
});

/* ── HORIZONTAL SCROLL ──────────────────────────── */
const hw = document.getElementById('horizontal-wrapper');
const hc = document.getElementById('horizontal-container');
ScrollTrigger.create({
  trigger: hc,
  start: 'top top',
  end: () => '+=' + (hw.scrollWidth - window.innerWidth + 200),
  pin: true,
  scrub: 1.2,
  onUpdate: self => {
    hw.style.transform = `translateX(${-self.progress * (hw.scrollWidth - window.innerWidth)}px)`;
  }
});

/* ── ZOOM TEXT ──────────────────────────────────── */
ScrollTrigger.create({
  trigger: '.zoom-section',
  start: 'top top', end: 'bottom top',
  scrub: true,
  onUpdate: self => {
    const s = 1 + self.progress * 7;
    const o = 1 - self.progress * 1.6;
    document.getElementById('zoom-word').style.transform = `scale(${s})`;
    document.getElementById('zoom-word').style.opacity = Math.max(0, o);
  }
});

/* ── REVEAL ON SCROLL ───────────────────────────── */
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in-view'); obs.unobserve(e.target); }
  });
}, { threshold: 0.15 });
reveals.forEach(el => obs.observe(el));

/* ── NAV BLEND FIX ──────────────────────────────── */
const navEl = document.getElementById('nav');
ScrollTrigger.create({
  trigger: '#process',
  start: 'top top', end: 'bottom top',
  onEnter: () => navEl.style.mixBlendMode = 'normal',
  onLeave: () => navEl.style.mixBlendMode = 'difference',
  onEnterBack: () => navEl.style.mixBlendMode = 'normal',
  onLeaveBack: () => navEl.style.mixBlendMode = 'difference',
});