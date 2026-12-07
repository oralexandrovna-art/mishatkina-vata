const formatsMenu = document.querySelector('#menu');
formatsMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => { formatsMenu.open = false; });
});

const formatVideos = [...document.querySelectorAll('.format-player video')];
formatVideos.forEach(video => {
  video.addEventListener('play', () => {
    formatVideos.forEach(other => { if (other !== video) other.pause(); });
  });
});

document.querySelectorAll('[data-video-src]').forEach(button => {
  const video = button.parentElement.querySelector('video');
  button.hidden = false;
  button.addEventListener('click', () => {
    video.src = button.dataset.videoSrc;
    video.controls = true;
    button.hidden = true;
    video.focus({ preventScroll: true });
    video.play().catch(() => {});
  });
});
