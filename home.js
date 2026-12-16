// Enhance the rendered, verified listing. Without JS the episode and sources still work.
(() => {
  const cards = [...document.querySelectorAll('.episode-grid .episode-card')];
  const primary = document.querySelector('.hero-actions .btn-watch');
  const latest = cards[0]?.querySelector('.card-link');
  const watch = cards[0]?.querySelector('.watch-link');
  const label = document.querySelector('.latest-title');
  if (primary && watch && latest && latest.href === primary.href) {
    primary.href = watch.href;
    primary.textContent = watch.textContent;
    primary.classList.add('direct-play');
    primary.setAttribute('aria-label', watch.textContent + ' — ' + latest.textContent);
    if (label) {
      const link = latest.cloneNode(true);
      link.className = 'latest-link';
      const caption = document.createElement('span');
      caption.textContent = 'Latest episode · Sources →';
      label.replaceChildren(caption, link);
    }
  }

  // Keep large tap targets and a short action row even on narrow cards.
  const icons = [...document.querySelectorAll('.nav .icon')];
  const network = link => link.hostname === 'youtu.be' ? 'youtube.com' : link.hostname.replace(/^www\./, '');
  for (const card of cards) {
    const title = card.querySelector('.card-link').textContent;
    const cover = card.querySelector('.cover-link');
    const preferred = card.querySelector('.watch-link');
    if (preferred && cover) {
      cover.href = preferred.href;
      cover.title = preferred.textContent + ' — ' + title;
      cover.classList.add('direct-play');
    }
    const sources = card.querySelector('.card-sources');
    sources.textContent = 'Sources';
    sources.setAttribute('aria-label', 'Sources for ' + title);
    for (const action of card.querySelectorAll('.watch-link')) {
      const icon = icons.find(link => network(link) === network(action))?.querySelector('svg');
      if (!icon) continue;
      action.title = action.textContent;
      action.setAttribute('aria-label', action.textContent + ' — ' + title);
      action.replaceChildren(icon.cloneNode(true));
      action.classList.add('platform');
    }
  }

  const toggle = document.querySelector('.plate-toggle');
  if (toggle) {
    const mat = toggle.closest('.plate-mat');
    const changeView = () => {
      const detail = mat.classList.toggle('detail');
      toggle.textContent = detail ? 'Show full image' : 'Show detail';
    };
    changeView();
    toggle.hidden = false;
    toggle.addEventListener('click', changeView);
  }
})();
