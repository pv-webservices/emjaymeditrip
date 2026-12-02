const header = document.querySelector<HTMLElement>('.site-header');
const drawer = document.querySelector<HTMLDialogElement>('#site-drawer');
const openButton = document.querySelector<HTMLButtonElement>('[data-drawer-open]');
const desktop = matchMedia('(min-width: 1200px)');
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
desktop.addEventListener('change', (event) => { if (event.matches) closeDrawer(); });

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

/* ---------- Lazy Google Map (contact page) ---------- */
const map = document.querySelector<HTMLElement>('[data-map]');
const mapButton = map?.querySelector('button');
if (map && mapButton) {
  mapButton.hidden = false;
  mapButton.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.title = 'Google Maps map of the Emjay Meditrip Chandigarh office address';
    frame.src = 'https://www.google.com/maps?q=' + encodeURIComponent(map.dataset.location ?? '') + '&output=embed';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.loading = 'lazy';
    map.replaceChildren(frame);
    frame.focus();
  });
}
