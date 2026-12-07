const eventMenu = document.querySelector('#menu');
eventMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => { eventMenu.open = false; });
});

const eventVideos = [...document.querySelectorAll('.format-player video, #video video')];
eventVideos.forEach(video => {
  video.addEventListener('play', () => {
    eventVideos.forEach(other => { if (other !== video) other.pause(); });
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
