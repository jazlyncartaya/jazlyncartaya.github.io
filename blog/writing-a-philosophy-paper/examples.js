// Open annotated examples without taking readers away from their place.
const viewer = document.getElementById('viewer');
const frame = viewer.querySelector('.image-scroll');
const scaleButton = viewer.querySelector('#scale');

function setZoom(zoomed) {
  frame.classList.toggle('zoomed', zoomed);
  scaleButton.setAttribute('aria-pressed', String(zoomed));
  scaleButton.textContent = zoomed ? 'Zoom out' : 'Zoom in';
  // Start at the conclusion when zooming the map, and top left for paper pages.
  const centerMap = zoomed && frame.querySelector('.argument-map');
  frame.scrollTo(centerMap ? (frame.scrollWidth - frame.clientWidth) / 2 : 0, 0);
}

if (typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('.enlarge')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      const image = link.querySelector('img').cloneNode();
      image.loading = 'eager';
      frame.replaceChildren(image);
      viewer.showModal();
      setZoom(false);
    });
  }

  scaleButton.addEventListener('click', () => setZoom(!frame.classList.contains('zoomed')));
  frame.addEventListener('click', (event) => {
    if (event.target.tagName === 'IMG') scaleButton.click();
  });
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => frame.replaceChildren());
}
