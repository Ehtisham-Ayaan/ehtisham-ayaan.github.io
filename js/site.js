(() => {
  // Mobile menu
  const menu = document.querySelector('.menu');
  const links = document.getElementById('nav-links');
  const setMenu = open => {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  };
  menu.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && links.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Draw the timeline bars once, when they scroll into view
  const trace = document.querySelector('.trace');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    trace.classList.add('will-draw');
    new IntersectionObserver((entries, observer) => {
      // also draw when the reader has already scrolled past
      if (!entries.some(e => e.isIntersecting || e.boundingClientRect.top < 0)) return;
      trace.classList.add('drawn');
      observer.disconnect();
    }, { threshold: [0, 0.25] }).observe(trace);
  }

  // Screenshots rise and diagrams play once, when they scroll into view
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const once = (items, before, after, options) => {
      const observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
        if (!isIntersecting && boundingClientRect.top > 0) return;
        target.classList.replace(before, after);
        observer.unobserve(target);
      }), options);
      items.forEach(item => {
        item.classList.add(before);
        observer.observe(item);
      });
    };

    const pictures = [...document.querySelectorAll('main .shot, .phones img, .loops-panel')];
    pictures.forEach(picture => {
      const group = picture.closest('.strip, .phones div, .more');
      const position = group ? [...group.querySelectorAll('.shot, .loops-panel, img')].filter(e => pictures.includes(e)).indexOf(picture) : 0;
      picture.style.setProperty('--n', position);
    });
    once(pictures, 'wait', 'enter', { rootMargin: '0px 0px -10% 0px' });

    const diagrams = document.querySelectorAll('.flow, .stack');
    diagrams.forEach(diagram => {
      const stages = [...diagram.children];
      diagram.style.setProperty('--n', stages.length);
      stages.forEach((stage, i) => {
        stage.style.setProperty('--i', i);
        if (i && !stage.matches('.layer')) stage.insertAdjacentHTML('beforeend', '<i class="dot"></i>');
      });
    });
    once(diagrams, 'queue', 'play', { rootMargin: '0px 0px -25% 0px' });
  }

  // Mark the section being read in the menu
  if ('IntersectionObserver' in window) {
    const reading = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      const link = links.querySelector(`a[href="#${target.id}"]`);
      if (!link) return;
      if (isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }), { rootMargin: '-45% 0px -54% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => reading.observe(section));
  }

  // Screenshot viewer. Without JavaScript the links open the image itself.
  const galleries = {
    Geviti: ['img/portfolio/geviti.png'],
    mSuite: ['img/portfolio/msuite.png', ...Array.from({ length: 19 }, (_, i) => `img/portfolio/gallery/msuite-${i + 2}.png`)],
    LawSpaceMatch: ['img/portfolio/lawspace.png'],
    Cinekit: ['img/portfolio/cinekit2.png', 'img/portfolio/cinekit.png'],
  };
  const viewer = document.getElementById('viewer');
  const image = viewer.querySelector('img');
  const title = viewer.querySelector('h2');
  const nav = viewer.querySelector('.viewer-nav');
  const count = viewer.querySelector('.viewer-count');
  const [previous, next] = nav.querySelectorAll('button');
  let name, index;

  const show = i => {
    const list = galleries[name];
    if (i < 0 || i >= list.length) return;
    index = i;
    image.src = list[i];
    image.classList.remove('swap');
    void image.offsetWidth; // restart the fade
    image.classList.add('swap');
    image.alt = `${name} screenshot ${i + 1} of ${list.length}`;
    title.textContent = name;
    count.textContent = `${i + 1} / ${list.length}`;
    nav.hidden = list.length === 1;
    previous.disabled = i === 0;
    next.disabled = i === list.length - 1;
  };

  document.querySelectorAll('[data-gallery]').forEach(link => {
    link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || !viewer.showModal) return;
      e.preventDefault();
      name = link.dataset.gallery;
      show(Math.max(0, galleries[name].indexOf(link.getAttribute('href'))));
      viewer.showModal();
    });
  });
  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
})();
