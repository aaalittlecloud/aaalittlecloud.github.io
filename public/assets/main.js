(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  const host = document.getElementById('cards');
  const items = window.PROJECTS || [];
  if (!host) return;

  const frag = document.createDocumentFragment();
  for (const item of items) {
    const card = document.createElement('article');
    card.className = 'card';

    const title = document.createElement('h3');
    const link = document.createElement('a');
    link.href = item.url;
    link.textContent = item.name;
    link.rel = 'noopener';
    title.appendChild(link);

    const desc = document.createElement('p');
    desc.textContent = item.description || '';

    const meta = document.createElement('div');
    meta.className = 'meta';
    for (const tag of item.tags || []) {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      meta.appendChild(span);
    }

    card.append(title, desc, meta);
    frag.appendChild(card);
  }
  host.appendChild(frag);
})();
