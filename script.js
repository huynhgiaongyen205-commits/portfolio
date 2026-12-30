const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelectorAll('[data-category]').forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter;
  });
}));

const viewer = document.querySelector('#viewer');
const viewerContent = document.querySelector('#viewer-content');
const caption = document.querySelector('#caption');
function openPhoto(src, title) {
  const image = new Image();
  image.src = src;
  image.alt = title;
  viewerContent.replaceChildren(image);
  caption.textContent = title;
  viewer.showModal();
}
document.querySelectorAll('[data-photo]').forEach(button => {
  button.addEventListener('click', () => openPhoto(button.dataset.photo, button.dataset.title));
});
document.querySelector('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });

function addPhoto(src, title) {
  const figure = document.createElement('figure');
  const button = document.createElement('button');
  button.className = 'shot';
  button.setAttribute('aria-label', 'Phóng to ' + title);
  const image = new Image();
  image.src = src;
  image.alt = title;
  button.append(image);
  button.addEventListener('click', () => openPhoto(src, title));
  const label = document.createElement('figcaption');
  label.textContent = title;
  figure.append(button, label);
  document.querySelector('#photo-grid').append(figure);
}
function addVideo(src, title) {
  const figure = document.createElement('figure');
  const video = document.createElement('video');
  video.className = 'shot';
  video.src = src;
  video.controls = true;
  video.playsInline = true;
  video.preload = 'metadata';
  const label = document.createElement('figcaption');
  label.textContent = title;
  figure.append(video, label);
  document.querySelector('#video-grid').append(figure);
}
const media = window.PORTFOLIO_MEDIA || { photos: [], videos: [] };
media.photos.forEach(item => addPhoto(item.src, item.title));
media.videos.forEach(item => addVideo(item.src, item.title));
for (const [id, add] of [['photo-input', addPhoto], ['video-input', addVideo]]) {
  document.getElementById(id).addEventListener('change', event => {
    for (const file of event.target.files) add(URL.createObjectURL(file), file.name);
    event.target.value = '';
  });
}
