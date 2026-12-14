const controls = document.querySelector('.archive-filters');
if (controls) {
  const buttons = [...controls.querySelectorAll('button[data-filter]')];
  const cards = [...document.querySelectorAll('#episode-grid [data-kind]')];
  const status = document.querySelector('#filter-status');
  const select = (requested, sync = false) => {
    const button = buttons.find(item => item.dataset.filter === requested) || buttons[0];
    const kind = button.dataset.filter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    cards.forEach(card => { card.hidden = kind !== 'all' && card.dataset.kind !== kind; });
    status.textContent = `${cards.filter(card => !card.hidden).length} episodes shown`;
    if (sync) {
      const url = new URL(location.href);
      if (kind === 'all') url.searchParams.delete('kind');
      else url.searchParams.set('kind', kind);
      history.replaceState(null, '', url);
    }
  };
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.filter, true)));
  select(new URL(location.href).searchParams.get('kind'));
  controls.hidden = false;
}
