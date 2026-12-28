document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.ed-header');
  const progress = document.getElementById('header-progress');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = max > 0 ? `${Math.min(100, (window.scrollY / max) * 100)}%` : '0%';
      }
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  /* Subtle Scroll Reveal */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-reveal');
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  /* Interactive Google Map Office Switcher (Contact Page) */
  const mapTabs = document.querySelectorAll('.map-tab[data-map-src]');
  const mapIframe = document.getElementById('studio-map-iframe');
  const mapAddress = document.getElementById('map-address-text');
  const mapCoords = document.getElementById('map-coords-text');
  const mapDirLink = document.getElementById('map-directions-link');
  const mapCard = document.getElementById('studio-map');

  if (mapTabs.length && mapIframe) {
    const selectOffice = (tab) => {
      mapTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (mapIframe.getAttribute('src') !== tab.dataset.mapSrc) {
        mapIframe.classList.add('is-loading');
        mapIframe.setAttribute('src', tab.dataset.mapSrc);
        mapIframe.setAttribute('title', tab.dataset.mapTitle || 'Vistara Trails Studio Map');
        mapIframe.addEventListener('load', () => mapIframe.classList.remove('is-loading'), { once: true });
        setTimeout(() => mapIframe.classList.remove('is-loading'), 900);
      }
      if (mapAddress) mapAddress.textContent = tab.dataset.mapAddress || '';
      if (mapCoords) mapCoords.textContent = `${tab.dataset.mapCoords || ''} · Appointment recommended`;
      if (mapDirLink) mapDirLink.setAttribute('href', tab.dataset.mapLink || '#');
    };

    mapTabs.forEach((tab) => tab.addEventListener('click', () => selectOffice(tab)));

    document.querySelectorAll('[data-focus-office]').forEach((link) => {
      link.addEventListener('click', () => {
        const targetName = link.dataset.focusOffice;
        const match = Array.from(mapTabs).find((t) => t.textContent.trim().toLowerCase() === targetName.toLowerCase());
        if (match) selectOffice(match);
        if (mapCard) {
          mapCard.classList.add('is-highlighted');
          setTimeout(() => mapCard.classList.remove('is-highlighted'), 1800);
        }
      });
    });
  }

  /* Quick Trip Interest Chips synced with #interest Select */
  const tripChips = document.querySelectorAll('.trip-chip[data-interest-value]');
  const interestSelect = document.getElementById('interest');
  if (tripChips.length && interestSelect) {
    const syncChips = (val) => {
      tripChips.forEach((chip) => chip.classList.toggle('is-active', chip.dataset.interestValue === val));
    };
    tripChips.forEach((chip) => chip.addEventListener('click', () => {
      interestSelect.value = chip.dataset.interestValue;
      syncChips(chip.dataset.interestValue);
    }));
    interestSelect.addEventListener('change', () => syncChips(interestSelect.value));
  }

  /* Auto-prefill Contact Form from Services query params */
  const prefillNote = document.getElementById('prefill-note');
  const messageField = document.getElementById('message');
  if (prefillNote && messageField && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get('package') || params.get('service');
    const travellers = params.get('travellers');
    if (pkg) {
      const parts = [pkg];
      if (travellers) parts.push(`${travellers} travellers`);
      prefillNote.textContent = `Pre-filled for: ${parts.join(' · ')}`;
      prefillNote.hidden = false;
      if (!messageField.value.trim()) {
        messageField.value = `Hi Vistara Trails team — I'd love to plan "${pkg}"${travellers ? ` for ${travellers} travellers` : ''}. Please share available dates and a quote.`;
      }
      if (interestSelect) {
        interestSelect.value = 'A specific destination';
        interestSelect.dispatchEvent(new Event('change'));
      }
    }
  }

  const edMenu = document.querySelector('.ed-menu-btn');
  const edDrawer = document.querySelector('.ed-mobile-drawer');
  if (edMenu && edDrawer) {
    const setDrawer = open => {
      edDrawer.classList.toggle('open', open);
      edMenu.setAttribute('aria-expanded', String(open));
      edMenu.innerHTML = open
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    };
    edMenu.addEventListener('click', () => setDrawer(!edDrawer.classList.contains('open')));
    edDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && edDrawer.classList.contains('open')) setDrawer(false);
    });
  }

  const menu = document.querySelector('.menu-button');
  const links = document.querySelector('.nav-links');
  if (menu && links) menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
    menu.textContent = open ? '×' : '☰';
  });

  document.querySelectorAll('.newsletter').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input.value.trim()) { input.value = ''; form.querySelector('button').textContent = 'Joined!'; }
  }));

  const finder = document.querySelector('.trip-finder');
  if (finder) finder.addEventListener('submit', e => {
    e.preventDefault();
    const button = finder.querySelector('.find-submit');
    button.textContent = 'Journeys found ✓';
    setTimeout(() => button.textContent = 'Find journeys', 2400);
  });

  const inquiry = document.querySelector('.inquiry-form');
  if (inquiry) inquiry.addEventListener('submit', e => {
    e.preventDefault();
    const status = inquiry.querySelector('.form-status');
    if (!inquiry.checkValidity()) { inquiry.reportValidity(); return; }
    status.textContent = 'Thank you — a Trail Planner will be in touch within one business day.';
    inquiry.reset();
  });
});
