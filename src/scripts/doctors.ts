/**
 * Doctors page: shows one specialty at a time, optionally narrowed to one hospital.
 * The state lives in the URL, so it can be linked to: /doctors?hospital=medanta#cardiology
 * Without JavaScript every specialty is listed in full and the links work as plain anchors.
 */
const ALL = 'all';

const finder = document.querySelector<HTMLElement>('[data-doctor-finder]');
const specialtySelect = finder?.querySelector<HTMLSelectElement>('select[name="specialty"]');
const hospitalSelect = finder?.querySelector<HTMLSelectElement>('select[name="hospital"]');
const countLabel = finder?.querySelector<HTMLElement>('[data-doctor-count]');

if (finder && specialtySelect && hospitalSelect && countLabel) {
  const groups = [...finder.querySelectorAll<HTMLElement>('[data-doctor-group]')];
  const empty = finder.querySelector<HTMLElement>('[data-doctor-empty]');
  const tiles = [...document.querySelectorAll<HTMLAnchorElement>('[data-doctor-tile]')];
  const hasOption = (select: HTMLSelectElement, value: string): boolean => [...select.options].some((option) => option.value === value);

  const render = (): void => {
    const specialty = specialtySelect.value;
    const hospital = hospitalSelect.value;
    const seen = new Set<string>();
    for (const group of groups) {
      const inSpecialty = specialty === ALL || group.id === specialty;
      const cards = [...group.querySelectorAll<HTMLElement>('[data-hospital]')];
      for (const card of cards) card.hidden = hospital !== ALL && card.dataset.hospital !== hospital;
      const visible = cards.filter((card) => !card.hidden);
      group.hidden = !inSpecialty || !visible.length;
      const count = group.querySelector('[data-group-count]');
      if (count) count.textContent = visible.length + (visible.length === 1 ? ' doctor' : ' doctors');
      // A doctor can appear under two specialties, so count each one once.
      if (!group.hidden) for (const card of visible) seen.add(card.dataset.hospital + '|' + card.querySelector('h4')?.textContent);
    }
    if (empty) empty.hidden = seen.size > 0;
    countLabel.textContent = seen.size + (seen.size === 1 ? ' doctor listed' : ' doctors listed');
    for (const tile of tiles) {
      if (tile.hash === '#' + specialty) tile.setAttribute('aria-current', 'true');
      else tile.removeAttribute('aria-current');
    }
  };

  const readUrl = (): string => {
    const hospital = new URLSearchParams(location.search).get('hospital') ?? ALL;
    hospitalSelect.value = hasOption(hospitalSelect, hospital) ? hospital : ALL;
    const hash = location.hash.slice(1);
    if (hash && hasOption(specialtySelect, hash)) return hash;
    // A link to one hospital shows everything it lists; otherwise start with the first specialty.
    return hospitalSelect.value === ALL ? groups[0].id : ALL;
  };

  const writeUrl = (): void => {
    const query = hospitalSelect.value === ALL ? '' : '?hospital=' + hospitalSelect.value;
    history.replaceState(history.state, '', location.pathname + query + '#' + specialtySelect.value);
  };

  const showFromUrl = (scroll: boolean): void => {
    specialtySelect.value = readUrl();
    render();
    if (scroll) finder.scrollIntoView();
  };

  for (const select of [specialtySelect, hospitalSelect]) {
    select.addEventListener('change', () => { render(); writeUrl(); });
  }
  window.addEventListener('hashchange', () => {
    if (hasOption(specialtySelect, location.hash.slice(1))) showFromUrl(true);
  });
  finder.querySelector('[data-doctor-reset]')?.addEventListener('click', () => {
    hospitalSelect.value = ALL;
    render();
    writeUrl();
    hospitalSelect.focus();
  });
  finder.querySelector<HTMLElement>('[data-doctor-filters]')?.removeAttribute('hidden');
  showFromUrl(Boolean(location.search || location.hash));
}
