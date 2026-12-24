(() => {
  const bar = document.querySelector('.filters');
  const buttons = [...bar.querySelectorAll('button')];
  const items = [...document.querySelectorAll('.item')];
  const projects = [...document.querySelectorAll('.project')];
  const status = document.getElementById('status');
  bar.hidden = false;

  const apply = (filter) => {
    let shown = 0;
    items.forEach((item) => {
      const match = !filter || item.dataset.tags.split(' ').includes(filter);
      item.hidden = !match;
      if (match) shown++;
    });
    projects.forEach((p) => { p.hidden = !p.querySelector('.item:not([hidden])'); });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
    return shown;
  };

  bar.addEventListener('click', (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const filter = button.dataset.filter;
    const shown = apply(filter);
    status.textContent = `Showing ${shown} work samples`;
    history.replaceState(null, '', filter ? `?show=${filter}` : location.pathname);
    // Bring the first result up under the filter bar.
    const first = projects.find((p) => !p.hidden);
    if (first && bar.getBoundingClientRect().top <= 0) first.scrollIntoView({ behavior: 'instant' });
  });

  // Links such as ?show=video open the page already filtered.
  const wanted = new URLSearchParams(location.search).get('show');
  if (buttons.some((b) => b.dataset.filter === wanted)) apply(wanted);

  // A color bar always reaches its project, even when a filter hid it.
  document.querySelector('.bars').addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link && document.querySelector(link.hash).hidden) apply('');
  });

  document.addEventListener('click', (e) => {
    const link = e.target.closest('.player');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const box = document.createElement('div');
    box.className = 'player';
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1`;
    frame.title = link.dataset.title;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allowFullscreen = true;
    box.append(frame);
    link.replaceWith(box);
    frame.focus();
  });
})();
