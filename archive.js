// Only search fields already visible in the published archive.
(() => {
  const tools = document.querySelector('.archive-tools');
  if (!tools) return;
  const buttons = [...tools.querySelectorAll('button[data-filter]')];
  const search = tools.querySelector('#archive-query');
  const clear = tools.querySelector('#clear-filters');
  const status = tools.querySelector('#filter-status');
  const simplify = value => value.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/ħ/g, 'h').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const index = [...document.querySelectorAll('#episode-grid [data-kind]')].map(card => ({
    card,
    text: simplify([...card.querySelectorAll('h3, p, time')].map(el => el.textContent).join(' ')),
  }));
  let kind = new URL(location.href).searchParams.get('kind');
  if (!buttons.some(item => item.dataset.filter === kind)) kind = 'all';

  function render() {
    const words = simplify(search.value).split(' ').filter(Boolean);
    let count = 0;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.filter === kind)));
    for (const {card, text} of index) {
      card.hidden = (kind !== 'all' && card.dataset.kind !== kind) || !words.every(word => text.includes(word));
      if (!card.hidden) count++;
    }
    status.textContent = count ? count + (count === 1 ? ' episode' : ' episodes') : 'No matches. Try a different subject or year.';
    clear.hidden = kind === 'all' && !search.value;
  }
  function select(value) {
    kind = value;
    render();
    if (!/^https?:$/.test(location.protocol)) return;
    const url = new URL(location.href);
    if (kind === 'all') url.searchParams.delete('kind');
    else url.searchParams.set('kind', kind);
    history.replaceState(null, '', url);
  }
  buttons.forEach(button => button.addEventListener('click', () => select(button.dataset.filter)));
  search.addEventListener('input', render);
  clear.addEventListener('click', () => {
    search.value = '';
    select('all');
    search.focus();
  });
  render();
  tools.hidden = false;
})();
