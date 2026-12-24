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

  // Illustration controls
  const scenes = document.getElementById('scenes');
  const attack = document.getElementById('attack');
  const pause = document.getElementById('pause');
  const verdict = document.getElementById('verdict');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let timers = [];
  attack.addEventListener('click', () => {
    timers.forEach(clearTimeout);
    scenes.classList.remove('attacked', 'alarm');
    verdict.textContent = '';
    void scenes.offsetWidth; // restart the animation
    scenes.classList.add('attacked');
    timers = [
      setTimeout(() => {
        scenes.classList.add('alarm');
        verdict.textContent = 'Blocked. It never reached the data.';
      }, still.matches ? 0 : 800),
      setTimeout(() => scenes.classList.remove('alarm'), 3200),
    ];
  });
  pause.addEventListener('click', () => {
    const paused = scenes.classList.toggle('paused');
    pause.classList.toggle('is-paused', paused);
    pause.title = paused ? 'Resume motion' : 'Pause motion';
    pause.setAttribute('aria-label', pause.title);
  });

  // Show the video button once the scheduled video is public
  const watch = document.querySelector('.watch');
  if (Date.parse(watch.dataset.live) <= Date.now()) {
    watch.hidden = false;
    document.querySelector('.video-soon').hidden = true;
  }

  // Draw the career bars once, when they scroll into view
  const trace = document.querySelector('.trace');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    trace.classList.add('will-draw');
    new IntersectionObserver((entries, observer) => {
      if (!entries.some(e => e.isIntersecting)) return;
      trace.classList.add('drawn');
      observer.disconnect();
    }, { threshold: 0.25 }).observe(trace);
  }

  // Pictures rise once as they scroll into view. Text never waits.
  if ('IntersectionObserver' in window && !still.matches) {
    const items = document.querySelectorAll(
      '.scenes, .project .media, .pair .shot, .phones img, .tile, .visit'
    );
    const entrances = new IntersectionObserver(entries => {
      entries.filter(e => e.isIntersecting).forEach(({ target }) => {
        target.classList.replace('wait', 'enter');
        entrances.unobserve(target);
        target.addEventListener('animationend', () => target.classList.remove('enter'), { once: true });
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(item => {
      if (item.getBoundingClientRect().top < innerHeight) return;
      item.style.setProperty('--n', [...item.parentElement.children].indexOf(item) % 3);
      item.classList.add('wait');
      entrances.observe(item);
    });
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
