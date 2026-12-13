const header = document.querySelector<HTMLElement>('.site-header');
const drawer = document.querySelector<HTMLDialogElement>('#site-drawer');
const openButton = document.querySelector<HTMLButtonElement>('[data-drawer-open]');
const desktop = matchMedia('(min-width: 1024px)');
const canHover = matchMedia('(hover: hover) and (pointer: fine)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Sticky header state ---------- */
let ticking = false;
const updateHeader = (): void => {
  header?.classList.toggle('is-scrolled', window.scrollY > 8);
  ticking = false;
};
updateHeader();
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(updateHeader); }
}, { passive: true });

/* ---------- Mobile drawer (right side) ---------- */
function closeDrawer(): void {
  if (drawer?.open) drawer.close();
}
openButton?.addEventListener('click', () => {
  if (!drawer) return;
  drawer.showModal();
  openButton.setAttribute('aria-expanded', 'true');
});
drawer?.addEventListener('close', () => {
  openButton?.setAttribute('aria-expanded', 'false');
  openButton?.focus({ preventScroll: true });
});
drawer?.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  if (target === drawer || target.closest('[data-drawer-close]') || target.closest('a[href]')) closeDrawer();
});
desktop.addEventListener('change', (event) => { if (event.matches && !header?.classList.contains('is-compact')) closeDrawer(); });

/* ---------- Desktop menu that no longer fits ----------
   Translated pages can have much longer menu labels than the English the header is designed for. If the menu
   would run off the screen, show the menu button instead. The class is removed and re-applied before paint. */
const navbar = header?.querySelector<HTMLElement>('.navbar');
const navList = header?.querySelector<HTMLElement>('.nav-list');
const navActions = header?.querySelector<HTMLElement>('.nav-actions');
if (header && navbar && navList && navActions && 'ResizeObserver' in window) {
  const fitMenu = (): void => {
    header.classList.remove('is-compact');
    // Compare edges rather than scrollWidth, which also counts the hidden Treatments panel.
    const bar = navbar.getBoundingClientRect();
    const actions = navActions.getBoundingClientRect();
    const isTooWide = desktop.matches && (actions.right > bar.right + 1 || actions.left < bar.left - 1);
    header.classList.toggle('is-compact', isTooWide);
    if (desktop.matches && !isTooWide) closeDrawer();
  };
  const observer = new ResizeObserver(fitMenu);
  for (const element of [navbar, navList]) observer.observe(element);
}

/* ---------- Desktop treatments mega menu (click, keyboard, and hover on fine pointers) ---------- */
for (const item of document.querySelectorAll<HTMLElement>('[data-menu]')) {
  const trigger = item.querySelector<HTMLButtonElement>('button');
  if (!trigger) continue;
  let hoverTimer = 0;
  const setOpen = (open: boolean): void => {
    item.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
  };
  trigger.addEventListener('click', () => setOpen(!item.classList.contains('is-open')));
  item.addEventListener('pointerenter', () => { if (canHover.matches) { clearTimeout(hoverTimer); setOpen(true); } });
  item.addEventListener('pointerleave', () => { if (canHover.matches) hoverTimer = window.setTimeout(() => setOpen(false), 160); });
  item.addEventListener('focusout', (event) => { if (!item.contains(event.relatedTarget as Node | null)) setOpen(false); });
  document.addEventListener('click', (event) => { if (!item.contains(event.target as Node)) setOpen(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && item.classList.contains('is-open')) { setOpen(false); trigger.focus(); }
  });
}

/* ---------- Reveal on scroll: only elements below the fold are hidden, so nothing flashes ---------- */
if ('IntersectionObserver' in window && !reduced.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target;
      target.classList.add('is-in');
      observer.unobserve(target);
      // Drop reveal classes afterwards so stagger delays never slow down hover transitions.
      window.setTimeout(() => target.classList.remove('will-reveal', 'is-in', 'delay-0', 'delay-1', 'delay-2', 'delay-3'), 1200);
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  const fold = window.innerHeight;
  for (const element of document.querySelectorAll<HTMLElement>('[data-reveal]')) {
    if (element.getBoundingClientRect().top < fold) continue;
    element.classList.add('will-reveal');
    observer.observe(element);
  }
}

/* ---------- Horizontal scrollers: prev/next controls ---------- */
for (const scroller of document.querySelectorAll<HTMLElement>('[data-scroller]')) {
  const track = scroller.querySelector<HTMLElement>('[data-track]');
  if (!track) continue;
  const prev = scroller.querySelector<HTMLButtonElement>('[data-prev]');
  const next = scroller.querySelector<HTMLButtonElement>('[data-next]');
  const step = (): number => (track.firstElementChild as HTMLElement | null)?.offsetWidth ?? track.clientWidth * 0.8;
  const sync = (): void => {
    if (prev) prev.disabled = track.scrollLeft <= 4;
    if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  };
  prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduced.matches ? 'auto' : 'smooth' }));
  next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduced.matches ? 'auto' : 'smooth' }));
  track.addEventListener('scroll', sync, { passive: true });
  sync();
}

/* ---------- Hero background video ----------
   Poster image paints first (LCP); the right-sized video loads after the page, then fades in once playing.
   Skipped for reduced motion and Data Saver; paused while off-screen; user can pause/resume. */
const heroVideo = document.querySelector<HTMLVideoElement>('[data-hero-video]');
const heroToggle = document.querySelector<HTMLButtonElement>('[data-hero-toggle]');
type NetworkInfo = { saveData?: boolean };
const saveData = (navigator as Navigator & { connection?: NetworkInfo }).connection?.saveData === true;

if (heroVideo && !reduced.matches && !saveData) {
  const phone = matchMedia('(max-width: 700px)');
  let userPaused = false;
  let inView = true;
  let loadedFor: boolean | null = null;

  const loadSources = (): void => {
    if (loadedFor === phone.matches) return;
    loadedFor = phone.matches;
    const base = '/video/' + (phone.matches ? 'hero-mobile' : 'hero-desktop');
    const sources = [
      [base + '.av1.mp4', 'video/mp4; codecs="av01.0.05M.08"'],
      [base + '.mp4', 'video/mp4; codecs="avc1.64001F"'],
    ].map(([src, type]) => Object.assign(document.createElement('source'), { src, type }));
    heroVideo.classList.remove('is-playing');
    heroVideo.replaceChildren(...sources);
    heroVideo.muted = true;
    heroVideo.load();
    play();
  };
  const play = (): void => {
    if (userPaused || !inView) return;
    heroVideo.play().catch(() => { /* autoplay blocked: poster stays visible */ });
  };
  heroVideo.addEventListener('playing', () => {
    heroVideo.classList.add('is-playing');
    if (heroToggle) heroToggle.hidden = false;
  });
  heroToggle?.addEventListener('click', () => {
    // Toggle the user's intent (not heroVideo.paused, which is also true while auto-paused off-screen).
    userPaused = !userPaused;
    heroToggle.setAttribute('aria-pressed', String(userPaused));
    heroToggle.querySelector('.sr-only')!.textContent = userPaused ? 'Play background video' : 'Pause background video';
    if (userPaused) heroVideo.pause(); else play();
  });
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) play(); else heroVideo.pause();
  }).observe(heroVideo);
  phone.addEventListener('change', loadSources);

  const start = (): void => {
    if ('requestIdleCallback' in window) requestIdleCallback(loadSources, { timeout: 1500 });
    else setTimeout(loadSources, 300);
  };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start, { once: true });
}
