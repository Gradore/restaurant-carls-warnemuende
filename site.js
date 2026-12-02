const panels = Array.from(document.querySelectorAll('.menu-panel'));
const categoryLinks = Array.from(document.querySelectorAll('.tabs a'));
function selectCategory(id) {
  const selected = panels.find(panel => panel.id === id);
  if (!selected) return;
  for (const panel of panels) {
    panel.hidden = panel !== selected;
    panel.classList.toggle('active', panel === selected);
  }
  for (const link of categoryLinks) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}
function restoreCategory() {
  const id = location.hash.slice(1);
  selectCategory(panels.some(panel => panel.id === id) ? id : panels[0].id);
}
restoreCategory();
window.addEventListener('popstate', restoreCategory);
window.addEventListener('hashchange', restoreCategory);
for (const link of [...categoryLinks, document.querySelector('.jump')]) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectCategory(link.hash.slice(1));
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);
    if (link.classList.contains('jump')) document.querySelector('#karte').scrollIntoView();
  });
}
const viewer = document.querySelector('#bild');
if (typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('.gallery a')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      const photo = viewer.querySelector('img');
      photo.src = link.href;
      photo.alt = link.querySelector('img').alt;
      viewer.querySelector('form span').textContent = photo.alt;
      viewer.showModal();
    });
  }
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
}